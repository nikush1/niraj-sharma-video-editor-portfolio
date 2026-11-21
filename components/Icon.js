// Inline SVG icons (replaces the ~1 MB Font Awesome download).
// They are 1em square and use currentColor, so they size and colour like text.
const STROKE = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

const ICONS = {
  'chevron-up': <path {...STROKE} d="m6 15 6-6 6 6" />,
  'chevron-left': <path {...STROKE} d="m15 18-6-6 6-6" />,
  'chevron-right': <path {...STROKE} d="m9 18 6-6-6-6" />,
  close: <path {...STROKE} d="M18 6 6 18M6 6l12 12" />,
  plus: <path {...STROKE} d="M12 5v14M5 12h14" />,
  play: <path fill="currentColor" d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" />,
  pause: <path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z" />,
  envelope: <g {...STROKE}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></g>,
  youtube: <g><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2C2 8.76 2 12 2 12s0 3.24.4 4.8a2.5 2.5 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77c.4-1.56.4-4.8.4-4.8s0-3.24-.4-4.8Z" /><path fill="#fff" d="m10 15 5.2-3L10 9z" /></g>,
  linkedin: <g fill="currentColor"><rect x="2.5" y="9" width="4" height="12" rx=".5" /><circle cx="4.5" cy="4.5" r="2.2" /><path d="M9.5 9h3.8v1.7c.6-1 1.9-2 3.9-2 3 0 4.3 1.9 4.3 5.2V21h-4v-6.4c0-1.6-.5-2.6-1.9-2.6-1.5 0-2.1 1.1-2.1 2.6V21h-4z" /></g>,
  instagram: <g {...STROKE}><rect x="2.5" y="2.5" width="19" height="19" rx="5" /><circle cx="12" cy="12" r="4.2" /><path d="M17.5 6.5h.01" strokeWidth="3" /></g>,
};

export default function Icon({ name, className = '', title }) {
  const shape = ICONS[name];
  if (!shape) return null;
  return (
    <svg className={`icon ${className}`.trim()} viewBox="0 0 24 24" width="1em" height="1em" focusable="false"
      aria-hidden={title ? undefined : 'true'} role={title ? 'img' : undefined}>
      {title && <title>{title}</title>}
      {shape}
    </svg>
  );
}
