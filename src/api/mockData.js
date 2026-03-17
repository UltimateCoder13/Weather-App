export const mockCurrentWeather = {
  name: "San Francisco",
  sys: { country: "US" },
  main: {
    temp: 18,
    feels_like: 17,
    humidity: 65,
    pressure: 1012,
    temp_max: 21,
    temp_min: 15,
  },
  weather: [
    {
      description: "partly cloudy",
      icon: "03d",
    },
  ],
  wind: {
    speed: 5.2,
    deg: 240,
  },
  visibility: 10000,
};

export const mockForecast = [
  { dt: 1710504000, main: { temp: 19 }, weather: [{ icon: "01d", description: "sunny" }] },
  { dt: 1710590400, main: { temp: 17 }, weather: [{ icon: "02d", description: "few clouds" }] },
  { dt: 1710676800, main: { temp: 16 }, weather: [{ icon: "03d", description: "cloudy" }] },
  { dt: 1710763200, main: { temp: 15 }, weather: [{ icon: "10d", description: "rain" }] },
  { dt: 1710849600, main: { temp: 18 }, weather: [{ icon: "01d", description: "sunny" }] },
];

export const getIconUrl = (icon, size = '2x') => `https://openweathermap.org/img/wn/${icon}@${size}.png`;
