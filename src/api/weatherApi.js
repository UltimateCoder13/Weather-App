/**
 * Open-Meteo API base URL - free, no API key required
 */
const BASE_URL = 'https://api.open-meteo.com/v1';

/**
 * Get latitude and longitude for a city name using Open-Meteo Geocoding API
 * @param {string} city
 * @returns {Promise<{latitude: number, longitude: number, name: string}>}
 */
export async function geocodeCity(city) {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
  );
  if (!res.ok) {
    throw new Error('Unable to lookup city location.');
  }
  const data = await res.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('City not found. Please check the spelling and try again.');
  }
  return {
    latitude: data.results[0].latitude,
    longitude: data.results[0].longitude,
    name: data.results[0].name,
  };
}

/**
 * Fetch weather by coordinates directly
 * @param {number} lat
 * @param {number} lon
 * @returns {Promise<Object>}
 */
export async function getWeatherByCoords(lat, lon) {
  const res = await fetch(
    `${BASE_URL}/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,uv_index,visibility,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
  );
  if (!res.ok) {
    throw new Error(`Weather data unavailable (${res.status}).`);
  }
  const data = await res.json();
  return data;
}

/**
 * Fetch air quality by coordinates
 * @param {number} lat
 * @param {number} lon
 * @returns {Promise<Object>}
 */
export async function getAirQuality(lat, lon) {
  const res = await fetch(
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi&timezone=auto`
  );
  if (!res.ok) {
    // If AQI fails, don't crash the whole app, just return null
    return { current: { us_aqi: null } };
  }
  const data = await res.json();
  return data;
}

/**
 * Reverse geocode coordinates to a city name using Nominatim (OpenStreetMap)
 * @param {number} lat
 * @param {number} lon
 * @returns {Promise<string>}
 */
export async function reverseGeocode(lat, lon) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`
  );
  if (!res.ok) return 'Unknown Location';
  const data = await res.json();
  return data.address.city || data.address.town || data.address.village || data.address.suburb || 'My Location';
}

export async function getCurrentWeather(city) {
  const location = await geocodeCity(city);
  const [data, aqiData] = await Promise.all([
    getWeatherByCoords(location.latitude, location.longitude),
    getAirQuality(location.latitude, location.longitude)
  ]);

  // Parse daily forecast for next 5 days
  const dailyForecast = [];
  for (let i = 1; i <= 5 && i < data.daily.time.length; i++) {
    const date = new Date(data.daily.time[i]);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const weatherInfo = getWeatherDescription(data.daily.weather_code[i]);
    dailyForecast.push({
      day: dayName,
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      high: data.daily.temperature_2m_max[i],
      low: data.daily.temperature_2m_min[i],
      weatherCode: data.daily.weather_code[i],
      description: weatherInfo.description,
      icon: weatherInfo.icon,
      theme: weatherInfo.theme,
    });
  }

  // Parse hourly forecast for the next 24 hours
  const hourlyForecast = [];
  const now = new Date();
  
  if (data.hourly && data.hourly.time) {
    for (let i = 0; i < data.hourly.time.length; i++) {
      const forecastTime = new Date(data.hourly.time[i]);
      // Only include hours from current hour up to 24 hours ahead
      if (forecastTime >= now && hourlyForecast.length < 24) {
        const weatherInfo = getWeatherDescription(data.hourly.weather_code[i]);
        let hourString = forecastTime.toLocaleTimeString('en-US', { hour: 'numeric' });
        
        // If it's the current hour, label it "Now"
        if (hourlyForecast.length === 0) {
            hourString = "Now";
        }

        hourlyForecast.push({
          time: hourString,
          temperature: data.hourly.temperature_2m[i],
          weatherCode: data.hourly.weather_code[i],
          description: weatherInfo.description,
          icon: weatherInfo.icon,
          theme: weatherInfo.theme
        });
      }
    }
  }

  return {
    temperature: data.current.temperature_2m,
    weatherCode: data.current.weather_code,
    feelsLike: data.current.apparent_temperature,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    windDirection: data.current.wind_direction_10m,
    windGusts: data.current.wind_gusts_10m,
    uvIndex: data.current.uv_index,
    visibility: data.current.visibility,
    aqi: aqiData?.current?.us_aqi,
    name: location.name,
    latitude: location.latitude,
    longitude: location.longitude,
    dailyForecast,
    hourlyForecast,
  };
}

/**
 * Convert WMO weather code to description, icon, and theme category
 * @param {number} code
 * @returns {{description: string, icon: string, theme: string}}
 */
export function getWeatherDescription(code) {
  const codes = {
    0: { description: 'Clear sky', icon: '01d', theme: 'clear' },
    1: { description: 'Mainly clear', icon: '01d', theme: 'clear' },
    2: { description: 'Partly cloudy', icon: '02d', theme: 'cloudy' },
    3: { description: 'Overcast', icon: '03d', theme: 'cloudy' },
    45: { description: 'Foggy', icon: '50d', theme: 'cloudy' },
    48: { description: 'Depositing rime fog', icon: '50d', theme: 'cloudy' },
    51: { description: 'Light drizzle', icon: '09d', theme: 'rainy' },
    53: { description: 'Moderate drizzle', icon: '09d', theme: 'rainy' },
    55: { description: 'Dense drizzle', icon: '09d', theme: 'rainy' },
    61: { description: 'Slight rain', icon: '10d', theme: 'rainy' },
    63: { description: 'Moderate rain', icon: '10d', theme: 'rainy' },
    65: { description: 'Heavy rain', icon: '10d', theme: 'rainy' },
    71: { description: 'Slight snow fall', icon: '13d', theme: 'snowy' },
    73: { description: 'Moderate snow fall', icon: '13d', theme: 'snowy' },
    75: { description: 'Heavy snow fall', icon: '13d', theme: 'snowy' },
    77: { description: 'Snow grains', icon: '13d', theme: 'snowy' },
    80: { description: 'Slight rain showers', icon: '09d', theme: 'rainy' },
    81: { description: 'Moderate rain showers', icon: '10d', theme: 'rainy' },
    82: { description: 'Violent rain showers', icon: '10d', theme: 'rainy' },
    95: { description: 'Thunderstorm', icon: '11d', theme: 'stormy' },
    96: { description: 'Thunderstorm with slight hail', icon: '11d', theme: 'stormy' },
    99: { description: 'Thunderstorm with heavy hail', icon: '11d', theme: 'stormy' },
  };
  return codes[code] || { description: 'Unknown', icon: '01d', theme: 'clear' };
}

/**
 * Build the URL for an OpenWeatherMap weather icon.
 * @param {string} iconCode
 * @param {'2x'|'4x'} size
 */
export function getIconUrl(iconCode, size = '2x') {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
}
