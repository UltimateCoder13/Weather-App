import { useState } from 'react';
import { useWeather } from '../hooks/useWeather';
import { MapPin, Search } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const { fetchWeather, fetchWeatherByCoords, loading, savedCities } = useWeather();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) fetchWeather(query);
  };

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert("Unable to retrieve your location");
      }
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-4 px-4 animate-fade-in">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 w-full">
        <div className="relative flex-1 group">
          <div className="absolute inset-0 bg-sky-400/5 blur-xl rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
          
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-sky-400 transition-colors duration-300" />
          
          <input
            id="city-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter city name..."
            autoComplete="off"
            className="input-field pl-14 pr-14"
            disabled={loading}
          />

          <button
            type="button"
            onClick={handleLocationClick}
            disabled={loading}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl text-white/20 hover:text-sky-400 hover:bg-white/5 transition-all duration-300"
            title="Use current location"
          >
            <MapPin className="w-5 h-5" />
          </button>
        </div>
        
        <button
          id="search-btn"
          type="submit"
          disabled={loading || !query.trim()}
          className="btn-primary disabled:opacity-20 disabled:grayscale disabled:cursor-not-allowed min-w-[160px]"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              <span>Searching</span>
            </>
          ) : (
            <span>Explore Weather</span>
          )}
        </button>
      </form>

      {/* Saved Cities Row */}
      {savedCities && savedCities.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center md:justify-start mt-2">
          {savedCities.map(city => (
            <button
              key={city}
              onClick={() => fetchWeather(city)}
              className="bg-black/25 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-sm text-white hover:bg-white/10 transition-colors shadow-sm"
            >
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
