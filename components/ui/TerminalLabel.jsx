/**
 * Small monospace micro-label with a terminal-prompt marker ($ or >).
 * Used for eyebrows, tags, and section kickers throughout the site.
 */
export default function TerminalLabel({ children, marker = "$", className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent ${className}`}>
      <span aria-hidden="true">{marker}</span>
      {children}
    </span>
  );
}
