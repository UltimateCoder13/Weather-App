import { useWeather } from '../hooks/useWeather';
import { motion } from 'framer-motion';
import { Wind, SunDim, Eye } from 'lucide-react';
import WindDetails from './WindDetails';

const getAqiStatus = (aqi) => {
  if (aqi == null) return { text: 'Unknown', color: 'bg-gray-400', textColor: 'text-gray-400' };
  if (aqi <= 50) return { text: 'Good', color: 'bg-green-400', textColor: 'text-green-400' };
  if (aqi <= 100) return { text: 'Moderate', color: 'bg-yellow-400', textColor: 'text-yellow-400' };
  if (aqi <= 150) return { text: 'Unhealthy for Sensitive Groups', color: 'bg-orange-400', textColor: 'text-orange-400' };
  if (aqi <= 200) return { text: 'Unhealthy', color: 'bg-red-500', textColor: 'text-red-500' };
  if (aqi <= 300) return { text: 'Very Unhealthy', color: 'bg-purple-500', textColor: 'text-purple-500' };
  return { text: 'Hazardous', color: 'bg-rose-900', textColor: 'text-rose-900' };
};

const getUvStatus = (uv) => {
  if (uv == null) return { text: 'Unknown', color: 'bg-gray-400', textColor: 'text-gray-400' };
  if (uv <= 2) return { text: 'Low', color: 'bg-green-400', textColor: 'text-green-400' };
  if (uv <= 5) return { text: 'Moderate', color: 'bg-yellow-400', textColor: 'text-yellow-400' };
  if (uv <= 7) return { text: 'High', color: 'bg-orange-400', textColor: 'text-orange-400' };
  if (uv <= 10) return { text: 'Very High', color: 'bg-red-500', textColor: 'text-red-500' };
  return { text: 'Extreme', color: 'bg-purple-500', textColor: 'text-purple-500' };
};

const getVisibilityStatus = (distance, unit) => {
  if (distance == null) return { text: 'Unknown', value: '--' };
  
  // API returns visibility in meters
  let valueAmt = 0;
  let unitLabel = '';

  if (unit === 'C') {
    valueAmt = distance / 1000;
    unitLabel = 'km';
  } else {
    // 1 meter = 0.000621371 miles
    valueAmt = distance * 0.000621371;
    unitLabel = 'mi';
  }

  // Descriptions roughly based on km thresholds
  const kmDist = distance / 1000;
  let text = '';
  if (kmDist > 10) text = 'Clear view';
  else if (kmDist > 5) text = 'Light haze';
  else if (kmDist > 2) text = 'Moderate haze';
  else text = 'Poor visibility';

  return { text, value: `${Math.round(valueAmt)}${unitLabel}` };
};

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function AqiUvSection() {
  const { currentWeather, unit } = useWeather();
  if (!currentWeather) return null;

  const aqiStatus = getAqiStatus(currentWeather.aqi);
  const uvStatus = getUvStatus(currentWeather.uvIndex);
  const visStatus = getVisibilityStatus(currentWeather.visibility, unit);

  // Calculate percentages for indicators
  const aqiValue = currentWeather.aqi || 0;
  // Cap at 300 for UI purposes or 100%
  const aqiPercent = Math.min((aqiValue / 300) * 100, 100);

  const uvValue = currentWeather.uvIndex || 0;
  // Cap UV at 11 for UI purposes
  const uvPercent = Math.min((uvValue / 11) * 100, 100);

  return (
    <motion.div 
      key={currentWeather.name}
      variants={container}
      initial="hidden"
      animate="visible"
      className="w-full max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 px-4"
    >
      {/* Air Quality Card */}
      <motion.div variants={item} className="flex-1 bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col gap-3 hover:bg-black/40 transition-colors">
        <div className="flex justify-between items-start mb-1">
          <div className="flex items-center gap-2">
            <Wind className="w-5 h-5 text-gray-300" />
            <span className="text-gray-200 text-sm font-semibold uppercase tracking-wider">Air Quality</span>
          </div>
        </div>
        
        <div>
          <span className="text-white font-bold text-3xl">{currentWeather.aqi ?? '--'}</span>
          <p className={`font-semibold text-sm ${aqiStatus.textColor} mt-1`}>{aqiStatus.text}</p>
        </div>

        {/* Linear Progress Bar */}
        <div className="mt-auto pt-2">
          <div className="relative w-full h-1.5 rounded-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-600">
             {currentWeather.aqi != null && (
               <div 
                 className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md border border-gray-200"
                 style={{ left: `calc(${aqiPercent}% - 6px)` }}
               />
             )}
          </div>
        </div>
      </motion.div>

      {/* UV Index Card */}
      <motion.div variants={item} className="flex-1 bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col gap-3 hover:bg-black/40 transition-colors">
        <div className="flex justify-between items-start mb-1">
          <div className="flex items-center gap-2">
            <SunDim className="w-5 h-5 text-gray-300" />
            <span className="text-gray-200 text-sm font-semibold uppercase tracking-wider">UV Index</span>
          </div>
        </div>
        
        <div>
          <span className="text-white font-bold text-3xl">{currentWeather.uvIndex ?? '--'}</span>
          <p className={`font-semibold text-sm ${uvStatus.textColor} mt-1`}>{uvStatus.text}</p>
        </div>

        {/* Linear Progress Bar */}
        <div className="mt-auto pt-2">
          <div className="relative w-full h-1.5 rounded-full bg-gradient-to-r from-green-400 via-yellow-400 to-purple-600">
             {currentWeather.uvIndex != null && (
               <div 
                 className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md border border-gray-200"
                 style={{ left: `calc(${uvPercent}% - 6px)` }}
               />
             )}
          </div>
        </div>
      </motion.div>

      {/* Visibility Card */}
      <motion.div variants={item} className="flex-1 bg-black/25 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col gap-3 hover:bg-black/40 transition-colors">
        <div className="flex justify-between items-start mb-1">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-gray-300" />
            <span className="text-gray-200 text-sm font-semibold uppercase tracking-wider">Visibility</span>
          </div>
        </div>
        
        <div>
          <span className="text-white font-bold text-3xl">{visStatus.value}</span>
          <p className="font-semibold text-sm text-gray-200 mt-1">{visStatus.text}</p>
        </div>

        {/* Empty space matching progress bars layout */}
        <div className="mt-auto pt-2 h-[6px]"></div>
      </motion.div>

      {/* Wind Details Card */}
      <WindDetails />
    </motion.div>
  );
}
