export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-bg">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent animate-pulse">
        $ loading --module=page
      </span>
      <div className="h-px w-40 overflow-hidden bg-border">
        <div className="h-full w-1/3 animate-[loading-bar_1.1s_ease-in-out_infinite] bg-accent" />
      </div>
      <style>{`
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
}
