export default function ErrorMessage({ message }) {
  return (
    <div className="max-w-lg mx-auto mt-6 animate-slide-up">
      <div className="glass-card p-5 border-red-500/30 bg-red-500/5 flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
        </div>
        <div>
          <p className="text-red-300 font-medium text-sm">Something went wrong</p>
          <p className="text-white/60 text-sm mt-0.5">{message}</p>
        </div>
      </div>
    </div>
  );
}
