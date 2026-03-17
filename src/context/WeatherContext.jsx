import { createContext, useCallback, useState } from 'react';
import { getCurrentWeather, getWeatherDescription, getWeatherByCoords, reverseGeocode, getAirQuality } from '../api/weatherApi';

export const WeatherContext = createContext(null);

export function WeatherProvider({ children }) {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourlyForecast, setHourlyForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastCity, setLastCity] = useState('');
  const [unit, setUnit] = useState('C'); // 'C' or 'F'
  const [savedCities, setSavedCities] = useState(() => {
    const saved = localStorage.getItem('savedCities');
    return saved ? JSON.parse(saved) : [];
  });

  const toggleUnit = useCallback(() => {
    setUnit((prev) => (prev === 'C' ? 'F' : 'C'));
  }, []);

  const toggleSavedCity = useCallback((cityName) => {
    setSavedCities((prev) => {
      let updated;
      if (prev.includes(cityName)) {
        updated = prev.filter(city => city !== cityName);
      } else {
        updated = [...prev, cityName];
      }
      localStorage.setItem('savedCities', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const formatTemp = useCallback((tempCelsius) => {
    if (tempCelsius == null) return null;
    if (unit === 'F') {
      return Math.round((tempCelsius * 9) / 5 + 32);
    }
    return Math.round(tempCelsius);
  }, [unit]);

  const updateWeatherData = useCallback((data, cityName) => {
    const weatherInfo = getWeatherDescription(data.current.weather_code);
    
    // Manual parsing of forecast 
    const dailyForecast = [];
    for (let i = 1; i <= 5 && i < data.daily.time.length; i++) {
      const date = new Date(data.daily.time[i]);
      const weatherDesc = getWeatherDescription(data.daily.weather_code[i]);
      dailyForecast.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        high: data.daily.temperature_2m_max[i],
        low: data.daily.temperature_2m_min[i],
        icon: weatherDesc.icon,
        description: weatherDesc.description,
      });
    }

    // Manual parsing of hourly forecast (if needed, otherwise rely on weatherApi output)
    const hourly = [];
    const now = new Date();
    if (data.hourly && data.hourly.time) {
      for (let i = 0; i < data.hourly.time.length; i++) {
        const forecastTime = new Date(data.hourly.time[i]);
        if (forecastTime >= now && hourly.length < 24) {
          const wInfo = getWeatherDescription(data.hourly.weather_code[i]);
          let hrStr = forecastTime.toLocaleTimeString('en-US', { hour: 'numeric' });
          if (hourly.length === 0) hrStr = "Now";
          
          hourly.push({
            time: hrStr,
            temperature: data.hourly.temperature_2m[i],
            theme: wInfo.theme
          });
        }
      }
    }

    setCurrentWeather({
      name: cityName,
      temperature: data.current.temperature_2m,
      weatherCode: data.current.weather_code,
      description: weatherInfo.description,
      icon: weatherInfo.icon,
      theme: weatherInfo.theme,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      windDirection: data.current.wind_direction_10m,
      windGusts: data.current.wind_gusts_10m,
      uvIndex: data.current.uv_index,
      visibility: data.current.visibility,
      aqi: data.aqi // we'll pass this in
    });
    setForecast(dailyForecast);
    setHourlyForecast(hourly);
  }, []);

  const fetchWeather = useCallback(
    async (city) => {
      if (!city.trim()) return;
      setLoading(true);
      setError(null);
      try {
        const data = await getCurrentWeather(city);
        const weatherInfo = getWeatherDescription(data.weatherCode);
        
        setCurrentWeather({
          name: data.name,
          temperature: data.temperature,
          weatherCode: data.weatherCode,
          description: weatherInfo.description,
          icon: weatherInfo.icon,
          theme: weatherInfo.theme,
          feelsLike: data.feelsLike,
          humidity: data.humidity,
          windSpeed: data.windSpeed,
          windDirection: data.windDirection,
          windGusts: data.windGusts,
          uvIndex: data.uvIndex,
          visibility: data.visibility,
          aqi: data.aqi
        });
        setForecast(data.dailyForecast);
        setHourlyForecast(data.hourlyForecast || []);
        setLastCity(city);
      } catch (err) {
        setError(err.message || 'Failed to fetch weather data');
        setCurrentWeather(null);
        setForecast([]);
        setHourlyForecast([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const fetchWeatherByCoords = useCallback(
    async (lat, lon) => {
      setLoading(true);
      setError(null);
      try {
        // Need to fetch AQI manually here since getweatherByCoords doesn't do it alone
        const [weatherData, aqiData, cityName] = await Promise.all([
          getWeatherByCoords(lat, lon),
          getAirQuality(lat, lon),
          reverseGeocode(lat, lon)
        ]);
        weatherData.aqi = aqiData?.current?.us_aqi;
        updateWeatherData(weatherData, cityName);
        setLastCity(cityName);
      } catch (err) {
        setError("Could not get weather for your location.");
      } finally {
        setLoading(false);
      }
    },
    [updateWeatherData]
  );

  return (
    <WeatherContext.Provider
      value={{ 
        currentWeather, forecast, hourlyForecast, loading, error, 
        fetchWeather, fetchWeatherByCoords,
        unit, toggleUnit, formatTemp,
        savedCities, toggleSavedCity
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}
