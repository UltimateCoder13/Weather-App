import { getIconUrl } from '../api/mockData';

export default function ForecastCard({ day }) {
  const { dt, main, weather } = day;
  const [w] = weather;
  const temp = Math.round(main.temp);
  const date = new Date(dt * 1000);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
  const time = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className="glass-card-hover flex-shrink-0 w-36 p-6 flex flex-col items-center gap-3 cursor-default">
      <div className="text-center">
        <p className="text-white/80 text-sm font-bold uppercase tracking-wider">
          {dayName}
        </p>
        <p className="text-white/30 text-[10px] font-medium uppercase mt-0.5">
          {time}
        </p>
      </div>
      <div className="relative">
        <div className="absolute inset-0 bg-sky-400/10 blur-xl rounded-full" />
        <img
          src={getIconUrl(w.icon, '2x')}
          alt={w.description}
          width={56}
          height={56}
          className="drop-shadow-lg relative z-10 hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="text-center">
        <p className="text-white font-black text-xl">{temp}°</p>
        <p className="text-white/40 text-[10px] capitalize leading-tight mt-1 truncate w-full px-1">{w.description}</p>
      </div>
    </div>
  );
}
