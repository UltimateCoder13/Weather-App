import { useWeather } from '../hooks/useWeather';
import { motion } from 'framer-motion';
import { Wind, Navigation } from 'lucide-react';

const getWindStatus = (speed, unit) => {
  if (speed == null) return 'Unknown';
  // Standardize to km/h for the logic checks
  const kmSpeed = unit === 'F' ? speed * 1.60934 : speed;

  if (kmSpeed < 5) return 'Calm';
  if (kmSpeed < 20) return 'Light breeze';
  if (kmSpeed < 40) return 'Moderate wind';
  if (kmSpeed < 60) return 'Strong wind';
  return 'Gale force';
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function WindDetails() {
  const { currentWeather, unit } = useWeather();
  if (!currentWeather || currentWeather.windDirection == null) return null;

  const { windSpeed, windDirection, windGusts } = currentWeather;
  const status = getWindStatus(windSpeed, unit);
  const speedUnit = unit === 'C' ? 'km/h' : 'mph';

  return (
    <motion.div variants={item} className="flex-1 bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col gap-3 hover:bg-black/40 transition-colors">
      <div className="flex justify-between items-start mb-1">
        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5 text-gray-300" />
          <span className="text-gray-200 text-sm font-semibold uppercase tracking-wider">Wind</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-2 flex-grow">
        {/* Compass Face */}
        <div className="relative w-24 h-24 rounded-full border-2 border-white/20 flex flex-col items-center justify-center bg-black/10 shadow-inner">
          <span className="absolute top-1 text-[10px] font-bold text-gray-400">N</span>
          <span className="absolute right-2 text-[10px] font-bold text-gray-400">E</span>
          <span className="absolute bottom-1 text-[10px] font-bold text-gray-400">S</span>
          <span className="absolute left-2 text-[10px] font-bold text-gray-400">W</span>
          
          <div 
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shadow-md border border-white/10 transition-transform duration-1000 ease-out"
            style={{ transform: `rotate(${windDirection}deg)` }}
          >
            <Navigation className="w-5 h-5 text-sky-400 fill-sky-400/50" />
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-baseline gap-1">
             <span className="text-white font-bold text-3xl">{Math.round(windSpeed)}</span>
             <span className="text-gray-300 text-sm">{speedUnit}</span>
          </div>
          {windGusts != null && (
            <div className="flex items-baseline gap-1">
              <span className="text-gray-300 text-sm">Gusts</span>
              <span className="text-white font-semibold text-lg">{Math.round(windGusts)}</span>
              <span className="text-gray-400 text-xs">{speedUnit}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-auto pt-2 border-t border-white/10">
        <p className="font-semibold text-sm text-gray-200">{status}</p>
      </div>
    </motion.div>
  );
}
