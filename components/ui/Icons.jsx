/**
 * Inline SVG icon set. Kept as one file so the whole site avoids an icon
 * library dependency. Every icon accepts className + aria-label for a11y.
 */

function Base({ children, className = "w-5 h-5", label, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconCode(props) {
  return (
    <Base {...props}>
      <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

export function IconDevice(props) {
  return (
    <Base {...props}>
      <rect x="6" y="2.5" width="12" height="19" rx="0" />
      <path d="M6 18h12" strokeLinecap="round" />
      <circle cx="12" cy="20" r="0.6" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function IconSearch(props) {
  return (
    <Base {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M20 20l-5-5" strokeLinecap="round" />
    </Base>
  );
}

export function IconMail(props) {
  return (
    <Base {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="0" />
      <path d="M3 6l9 7 9-7" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

export function IconShare(props) {
  return (
    <Base {...props}>
      <circle cx="18" cy="5" r="2.4" />
      <circle cx="6" cy="12" r="2.4" />
      <circle cx="18" cy="19" r="2.4" />
      <path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" strokeLinecap="round" />
    </Base>
  );
}

export function IconTerminal(props) {
  return (
    <Base {...props}>
      <rect x="2.5" y="4" width="19" height="16" rx="0" />
      <path d="M6 9l4 3-4 3M13 15h5" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

export function IconLayers(props) {
  return (
    <Base {...props}>
      <path d="M12 3l9 4.8-9 4.8-9-4.8L12 3z" strokeLinejoin="round" />
      <path d="M3 12.6l9 4.8 9-4.8M3 17.4l9 4.8 9-4.8" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

export function IconGrid(props) {
  return (
    <Base {...props}>
      <rect x="3" y="3" width="7.5" height="7.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" />
    </Base>
  );
}

export function IconArrowRight(props) {
  return (
    <Base {...props}>
      <path d="M4 12h16M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

export function IconArrowUp(props) {
  return (
    <Base {...props}>
      <path d="M12 19V5M5 11l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

export function IconMenu(props) {
  return (
    <Base {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
    </Base>
  );
}

export function IconClose(props) {
  return (
    <Base {...props}>
      <path d="M5 5l14 14M19 5L5 19" strokeLinecap="round" />
    </Base>
  );
}

export function IconStar(props) {
  return (
    <Base fill="currentColor" stroke="none" {...props}>
      <path d="M12 2.5l2.9 6.4 6.9.7-5.2 4.7 1.5 6.8L12 17.6 5.9 21.1l1.5-6.8-5.2-4.7 6.9-.7L12 2.5z" />
    </Base>
  );
}

export function IconCheck(props) {
  return (
    <Base {...props}>
      <path d="M4 12.5l5.5 5.5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  );
}

export function IconTwitter(props) {
  return (
    <Base fill="currentColor" stroke="none" {...props}>
      <path d="M20.5 5.5c-.7.3-1.4.5-2.2.6a3.8 3.8 0 001.7-2.1c-.8.5-1.6.8-2.5 1a3.8 3.8 0 00-6.5 3.5A10.8 10.8 0 013.1 4.4a3.8 3.8 0 001.2 5.1c-.6 0-1.2-.2-1.7-.5v.1a3.8 3.8 0 003.1 3.8c-.5.2-1.1.2-1.6.1a3.8 3.8 0 003.6 2.7 7.7 7.7 0 01-5.7 1.6 10.8 10.8 0 005.9 1.7c7 0 10.9-5.9 10.9-10.9v-.5c.8-.5 1.4-1.2 1.9-2z" />
    </Base>
  );
}

export function IconGithub(props) {
  return (
    <Base fill="currentColor" stroke="none" {...props}>
      <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 011-2.7c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.9 1a10 10 0 015.3 0c2-1.3 2.9-1 2.9-1 .6 1.4.2 2.4.1 2.7a3.9 3.9 0 011 2.7c0 3.9-2.4 4.7-4.6 5 .3.3.6.9.6 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z" />
    </Base>
  );
}

export function IconLinkedin(props) {
  return (
    <Base fill="currentColor" stroke="none" {...props}>
      <path d="M6.9 8.4H3.4V20h3.5V8.4zM5.2 3.3a2 2 0 100 4.1 2 2 0 000-4.1zM20.6 20h-3.5v-6.1c0-1.5 0-3.3-2-3.3s-2.4 1.6-2.4 3.2V20H9.2V8.4h3.4v1.6h.1a3.7 3.7 0 013.4-1.9c3.6 0 4.3 2.4 4.3 5.5V20z" />
    </Base>
  );
}

export function IconDribbble(props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path
        d="M4 9.5c4.2 1.5 9.5 1.6 15.4-.4M3.3 15c5.5-1.6 11.2-.8 15 1.9M9.5 3.2c3.4 4.8 5.3 10.3 5.6 17.4"
        strokeLinecap="round"
      />
    </Base>
  );
}
