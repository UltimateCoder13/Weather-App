import { useWeather } from '../hooks/useWeather';
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning } from 'lucide-react';
import { motion } from 'framer-motion';

const HourlyWeatherIcon = ({ theme, className }) => {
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
      staggerChildren: 0.05
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function HourlyForecast() {
  const { hourlyForecast, formatTemp, currentWeather } = useWeather();
  if (!hourlyForecast || hourlyForecast.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-6">
      <div className="flex items-center justify-between mb-4 px-4">
        <h3 className="text-gray-200 text-xs font-black uppercase tracking-[0.2em]">
          24-Hour Forecast
        </h3>
        <div className="h-[1px] flex-1 bg-white/10 ml-4" />
      </div>

      <div className="px-4">
        {/* Container with horizontal scroll, hiding scrollbar */}
        <motion.div 
          key={currentWeather?.name}
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex overflow-x-auto gap-3 pb-4 pt-1 px-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {hourlyForecast.map((hour, idx) => (
            <motion.div
              variants={item}
              key={idx}
              className="flex-shrink-0 bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-3 w-[80px] hover:bg-black/40 transition-colors"
            >
              <span className="text-gray-200 text-xs font-medium">{hour.time}</span>
              <HourlyWeatherIcon theme={hour.theme} className="w-8 h-8 text-white drop-shadow-md" />
              <span className="text-white font-bold text-base">{formatTemp(hour.temperature)}°</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
