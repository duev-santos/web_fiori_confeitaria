export function Arrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="0.9" className={className} aria-hidden>
      <path d="M8 15V7" strokeLinecap="round" />
      <path d="M8 7c-2.5 0-3-2-3-3.5C7 3.5 8 5 8 7zM8 7c2.5 0 3-2 3-3.5C9 3.5 8 5 8 7zM8 11c-2 0-3.5-1-3.5-2.5C6.500 8.500 8 9.500 8 11zM8 11c2 0 3.5-1 3.5-2.5C9.500 8.500 8 9.500 8 11z" strokeLinejoin="round" />
    </svg>
  );
}

export function Leaves({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="1" className={className} aria-hidden>
      <ellipse cx="38" cy="14" rx="9" ry="14" transform="rotate(-25 38 14)" />
      <ellipse cx="72" cy="36" rx="9" ry="19" transform="rotate(70 72 36)" />
      <ellipse cx="22" cy="46" rx="9" ry="19" transform="rotate(-72 22 46)" />
      <ellipse cx="60" cy="64" rx="9" ry="19" transform="rotate(72 60 64)" />
    </svg>
  );
}

export function Chat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden>
      <path d="M10 2.5a7.5 7.5 0 1 0 0 15c1.2 0 2.300-.3 3.300-.8l3.200.8-.9-3A7.500 7.500 0 0 0 10 2.500z" strokeLinejoin="round" />
    </svg>
  );
}
