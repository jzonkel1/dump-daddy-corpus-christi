// Lightweight inline SVG icons (stroke = currentColor). No icon library.
const S = ({ children, className = '', size = 24, fill = 'none', stroke = 2 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

export const Bolt = (p) => (<S {...p}><path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" /></S>)
export const Pin = (p) => (<S {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></S>)
export const Tag = (p) => (<S {...p}><path d="M20.6 13.4 12 22l-9-9V4h9l8.6 8.6a1.4 1.4 0 0 1 0 2Z" /><circle cx="7.5" cy="7.5" r="1.3" fill="currentColor" stroke="none" /></S>)
export const Hardhat = (p) => (<S {...p}><path d="M2 18h20" /><path d="M4 18a8 8 0 0 1 16 0" /><path d="M10 6h4v4" /><path d="M12 6V4" /></S>)
export const Calendar = (p) => (<S {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></S>)
export const Leaf = (p) => (<S {...p}><path d="M11 20A7 7 0 0 1 4 13c0-6 7-9 16-9 0 9-3 16-9 16Z" /><path d="M4 20c3-4 6-6 10-7" /></S>)
export const Dumpster = (p) => (<S {...p}><path d="M3 8h18l-1.5 10.5A2 2 0 0 1 17.5 20h-11a2 2 0 0 1-2-1.5L3 8Z" /><path d="M2 8l1-2h18l1 2M8 8v12M16 8v12" /></S>)
export const Sofa = (p) => (<S {...p}><path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3" /><path d="M2 13a2 2 0 0 1 2 2v3h16v-3a2 2 0 0 1 2-2 2 2 0 0 0-2-2 2 2 0 0 0-2 2v1H6v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2Z" /><path d="M5 18v2M19 18v2" /></S>)
export const Truck = (p) => (<S {...p}><path d="M2 6h11v9H2zM13 9h4l3 3v3h-7z" /><circle cx="6" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></S>)
export const Recycle = (p) => (<S {...p}><path d="M7 19H4.8a1.8 1.8 0 0 1-1.5-2.7l2-3.3M12 4.5 13.9 8M17 5.5l1.2 2 2.6-1M14.7 19h2.5a1.8 1.8 0 0 0 1.6-2.7L17 12M8.5 6.5 6.6 3.4a1.8 1.8 0 0 0-3 0L2 6M9 19h3" /></S>)
export const Phone = (p) => (<S {...p}><path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L17 12l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z" /></S>)
export const Check = (p) => (<S {...p}><path d="M20 6 9 17l-5-5" /></S>)
export const ChevronDown = (p) => (<S {...p}><path d="m6 9 6 6 6-6" /></S>)
export const ArrowRight = (p) => (<S {...p}><path d="M5 12h14M13 6l6 6-6 6" /></S>)
export const Star = ({ filled = true, ...p }) => (
  <S {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 2.5 15 9l7 .6-5.3 4.6L18.2 21 12 17.3 5.8 21l1.5-6.8L2 9.6 9 9l3-6.5Z" />
  </S>
)
export const Menu = (p) => (<S {...p}><path d="M3 6h18M3 12h18M3 18h18" /></S>)
export const X = (p) => (<S {...p}><path d="M18 6 6 18M6 6l12 12" /></S>)
export const Plus = (p) => (<S {...p}><path d="M12 5v14M5 12h14" /></S>)
export const Minus = (p) => (<S {...p}><path d="M5 12h14" /></S>)
export const Quote = (p) => (<S {...p} fill="currentColor" stroke="none"><path d="M10 7H6a3 3 0 0 0-3 3v7h7v-7H6l4-6Zm11 0h-4a3 3 0 0 0-3 3v7h7v-7h-4l4-6Z" /></S>)
export const Play = (p) => (<S {...p} fill="currentColor" stroke="none"><path d="M8 5v14l11-7z" /></S>)
export const Upload = (p) => (<S {...p}><path d="M12 16V4M8 8l4-4 4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></S>)
export const MapPin = Pin
export const Facebook = (p) => (<S {...p} fill="currentColor" stroke="none"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.4v1.7H16l-.4 2.9h-2.2v7A10 10 0 0 0 22 12Z" /></S>)
export const Instagram = (p) => (<S {...p}><rect x="2.5" y="2.5" width="19" height="19" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></S>)
export const Tiktok = (p) => (<S {...p} fill="currentColor" stroke="none"><path d="M16 3c.3 2.1 1.5 3.6 3.6 3.9v2.6c-1.3.1-2.5-.3-3.6-1v6.1a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.7a2.9 2.9 0 1 0 2 2.8V3H16Z" /></S>)
