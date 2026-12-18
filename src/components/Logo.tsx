import { useSearchParams } from 'react-router-dom';
import { useId } from 'react';
import { christmasActive } from '../lib/christmas';
import '../styles/christmas.css';

// Brand mark: slanted VND letters (same geometry as scripts/make-icons.mjs).
const D = 'M0 0H9L15 24L21 0H30L20 40H10Z M32 40V0H41L51 22V0H60V40H51L41 18V40Z M63 0H83L93 10V30L83 40H63Z M72 8V32H79L84 27V13L79 8Z';

function useChristmas() {
  const [params] = useSearchParams();
  return christmasActive(params);
}

function SantaHat() {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 80 58" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-red`} x1="0.15" y1="0" x2="0.85" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#ff685e" />
          <stop offset=".42" stopColor="#e82c38" />
          <stop offset="1" stopColor="#a30924" />
        </linearGradient>
        <linearGradient id={`${id}-fur`} x1="0" y1="0" x2=".2" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset=".65" stopColor="#f3f3ee" />
          <stop offset="1" stopColor="#c9d3d3" />
        </linearGradient>
      </defs>
      <path d="M16 39C19 29 21 16 35 9 48 2 61 5 68 16c5 8 4 16 4 23L23 48Z"
        fill={`url(#${id}-red)`} stroke="#9e1930" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M38 10C25 11 18 19 14 29l-5 8 7 4c8-5 12-11 15-18 2-5 5-9 10-12Z"
        fill={`url(#${id}-red)`} stroke="#ad1930" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M34 13c-5 4-8 10-10 16M56 10c8 5 12 13 12 23"
        fill="none" stroke="#ff8a79" strokeOpacity=".65" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M47 20c-4 6-6 11-7 16" fill="none" stroke="#8f122c" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18 39c11-5 31-9 48-10 4 0 7 2 8 6l2 7c1 3-2 5-5 5-18 0-37 3-51 7-4 1-7-1-8-5l-1-4c-1-3 3-5 7-6Z"
        fill={`url(#${id}-fur)`} stroke="#b5c3c4" strokeWidth="1.3" />
      <path d="M19 44c14-5 34-8 51-9" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".8" />
      <path d="M5 33c2-3 5-4 8-3 4 0 7 3 8 7 0 4-3 8-7 9-5 1-10-2-11-6-1-3 0-5 2-7Z"
        fill={`url(#${id}-fur)`} stroke="#b5c3c4" strokeWidth="1.3" />
      <circle cx="9" cy="35" r="2.5" fill="#fff" opacity=".85" />
    </svg>
  );
}

export function LogoMark({ height = 28 }: { height?: number }) {
  const xmas = useChristmas();
  return (
    <span className="xmas-logo-mark">
      <svg height={height} viewBox="0 0 106 40" role="img" aria-label="VND">
        <g transform="translate(12 0) skewX(-16.7)">
          <path d={D} fill="var(--accent)" fillRule="evenodd" />
        </g>
      </svg>
      {xmas && (
        <span className="xmas-hat-logo" aria-hidden>
          <SantaHat />
        </span>
      )}
    </span>
  );
}

export function Logo({ size = 'md', tagline = false }: { size?: 'sm' | 'md' | 'lg'; tagline?: boolean }) {
  const h = size === 'lg' ? 56 : size === 'md' ? 30 : 22;
  return (
    <div className={`logo logo-${size}`}>
      <LogoMark height={h} />
      <div className="logo-sub">VITIA NIGHT DROP</div>
      {tagline && <div className="logo-tag">NE DALIM PËR TY.</div>}
    </div>
  );
}
