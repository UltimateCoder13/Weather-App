import { useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import HourlyForecast from './components/HourlyForecast';
import ForecastSection from './components/ForecastSection';
import AqiUvSection from './components/AqiUvSection';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { WeatherProvider } from './context/WeatherContext';
import { useWeather } from './hooks/useWeather';

function AppContent() {
  const { loading, error, currentWeather, unit, toggleUnit, savedCities, fetchWeather } = useWeather();
  const theme = currentWeather?.theme || 'default';

  const getBackgroundClass = (theme) => {
    switch (theme) {
      case 'clear':
        return 'bg-gradient-to-br from-sky-400 to-blue-600';
      case 'cloudy':
        return 'bg-gradient-to-br from-slate-500 to-slate-800';
      case 'rainy':
      case 'stormy':
        return 'bg-gradient-to-br from-gray-700 to-indigo-900';
      case 'snowy':
        return 'bg-gradient-to-br from-blue-200 to-cyan-600';
      default:
        return 'bg-gradient-to-br from-slate-800 to-slate-950'; // Default dark fallback
    }
  };

  const bgClass = getBackgroundClass(theme);

  return (
    <div className={`min-h-screen relative flex flex-col items-center px-4 py-12 md:py-20 gap-10 transition-colors duration-1000 ${bgClass} text-white drop-shadow-md`}>
      
      {/* Absolute Unit Toggle */}
      <div className="absolute top-6 right-6 md:top-8 md:right-8 z-50">
        <button
          onClick={toggleUnit}
          className="bg-black/25 backdrop-blur-md border border-white/10 rounded-full flex items-center p-1 cursor-pointer hover:bg-black/40 transition-colors shadow-lg"
        >
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${unit === 'C' ? 'bg-sky-500 text-white shadow-md' : 'text-gray-300'}`}>
            °C
          </div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${unit === 'F' ? 'bg-sky-500 text-white shadow-md' : 'text-gray-300'}`}>
            °F
          </div>
        </button>
      </div>

      {/* Header */}
      <header className="text-center max-w-2xl w-full">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="text-4xl">⛅</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Weather<span className="text-sky-400">Now</span>
          </h1>
        </div>
        <p className="text-white/40 text-sm">Real-time weather for any city in the world</p>
      </header>

      {/* Search & Saved Cities */}
      <div className="w-full max-w-3xl flex flex-col gap-4">
        <SearchBar />
      </div>

      {/* States */}
      {loading && <LoadingSpinner />}
      {!loading && error && <ErrorMessage message={error} />}

      {/* Results */}
      {!loading && !error && (
        <div className="w-full flex flex-col gap-6">
          <WeatherCard />
          <HourlyForecast />
          <ForecastSection />
          <AqiUvSection />
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && !currentWeather && (
        <div className="flex flex-col items-center gap-3 mt-8 animate-fade-in">
          <span className="text-7xl opacity-20">🌍</span>
          <p className="text-white/30 text-sm">Click the button above or search for a city</p>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto pt-8 text-white/20 text-xs text-center">
        Data provided by <a href="https://open-meteo.com" target="_blank" rel="noreferrer"
          className="underline hover:text-white/40 transition-colors">Open-Meteo</a>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <WeatherProvider>
      <AppContent />
      <SpeedInsights />
    </WeatherProvider>
  );
}
