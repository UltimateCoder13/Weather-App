import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning } from 'lucide-react';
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

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function ForecastSection() {
  const { forecast, formatTemp, currentWeather } = useWeather();
  if (!forecast || forecast.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-4">
      <div className="flex items-center justify-between mb-6 px-4">
        <h3 className="text-gray-200 text-xs font-black uppercase tracking-[0.2em]">
          5-Day Forecast
        </h3>
        <div className="h-[1px] flex-1 bg-white/10 ml-4" />
      </div>
      <motion.div 
        key={currentWeather?.name}
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-5 gap-3 px-4"
      >
        {forecast.map((day, idx) => {
          return (
            <motion.div
              variants={item}
              key={idx}
              className="bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 hover:bg-black/40 transition-colors"
            >
              <span className="text-gray-200 text-xs font-medium">{day.day}</span>
              <WeatherIcon theme={day.theme} className="w-10 h-10 text-white drop-shadow-md" />
              <div className="text-center">
                <span className="text-white font-bold text-sm">{formatTemp(day.high)}°</span>
                <span className="text-gray-200 text-xs ml-1">{formatTemp(day.low)}°</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
