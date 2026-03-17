export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 animate-fade-in">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-white/10" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-sky-400 animate-spin" />
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-sky-300/50 animate-spin" style={{ animationDuration: '0.8s' }} />
      </div>
      <p className="text-white/50 text-sm tracking-widest uppercase">Fetching weather</p>
    </div>
  );
}
