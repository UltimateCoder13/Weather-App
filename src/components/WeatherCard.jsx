import { Wind, Droplets, Thermometer, Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Star } from 'lucide-react';
import { useWeather } from "../hooks/useWeather";
import { motion } from 'framer-motion';

const WeatherIcon = ({ theme, className }) => {
  switch (theme) {
    case 'clear': return <Sun className={className} />;
    case 'cloudy': return <Cloud className={className} />;
    case 'rainy': return <CloudRain className={className} />;
    case 'snowy': return <CloudSnow className={className} />;
    case 'stormy': return <CloudLightning className={className} />;
    default: return <Sun className={className} />;
  }
};

export default function WeatherCard() {
  const { currentWeather, formatTemp, unit, savedCities, toggleSavedCity } = useWeather();
  if (!currentWeather) return null;

  const { name, temperature, description, theme, feelsLike, humidity, windSpeed } = currentWeather;
  const temp = formatTemp(temperature);
  const formattedFeelsLike = formatTemp(feelsLike);
  const unitSymbol = unit === 'C' ? '°C' : '°F';
  const isSaved = savedCities && savedCities.includes(name);

  return (
    <motion.div 
      key={name}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative w-full max-w-3xl mx-auto overflow-hidden"
    >
      {/* Glassmorphism card */}
      <div className="relative bg-black/25 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl overflow-visible">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-sky-500/10 blur-[100px] rounded-full group-hover:bg-sky-500/20 transition-all duration-700 pointer-events-none" />

        {/* Header row */}
        <div className="flex items-start justify-between gap-4 relative z-10 w-full">
          <div>
            <div className="flex items-center gap-4">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
                {name}
              </h2>
              {/* Added opacity-100 and text-red-500 test logic */}
              <button 
                onClick={() => toggleSavedCity(name)}
                className="transition-transform hover:scale-110 active:scale-95 flex-shrink-0 cursor-pointer"
                title={isSaved ? "Remove from saved cities" : "Save this city"}
              >
                <Star 
                  strokeWidth={2}
                  className={`w-8 h-8 transition-colors text-red-500 opacity-100 ${
                    isSaved ? 'fill-red-500' : ''
                  }`} 
                />
              </button>
            </div>
            <p className="text-gray-200 mt-2 capitalize text-lg font-medium tracking-wide flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              {description}
            </p>
          </div>
        </div>

        {/* Main temperature & icon */}
        <div className="flex items-center gap-8 mt-10 relative z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-sky-400/20 blur-3xl rounded-full" />
            <WeatherIcon
              theme={theme}
              className="w-24 h-24 text-white drop-shadow-2xl animate-float relative z-10"
            />
          </div>
          <div>
            <div className="flex items-baseline">
              <p className="text-8xl md:text-9xl font-black text-white text-glow leading-none tracking-tighter">
                {temp}
              </p>
              <span className="text-4xl md:text-5xl font-light text-gray-200 ml-1 mb-4">
                {unitSymbol}
              </span>
            </div>
          </div>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-3 gap-4 mt-10 relative z-10">
          <div className="bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2">
            <Thermometer className="w-6 h-6 text-sky-400" />
            <span className="text-gray-200 text-xs font-medium">Feels Like</span>
            <span className="text-white font-bold text-lg">{formattedFeelsLike}{unitSymbol}</span>
          </div>
          <div className="bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2">
            <Droplets className="w-6 h-6 text-blue-400" />
            <span className="text-gray-200 text-xs font-medium">Humidity</span>
            <span className="text-white font-bold text-lg">{Math.round(humidity)}%</span>
          </div>
          <div className="bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2">
            <Wind className="w-6 h-6 text-teal-400" />
            <span className="text-gray-200 text-xs font-medium">Wind Speed</span>
            <span className="text-white font-bold text-lg">{windSpeed} km/h</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
