const paths = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  external: <path d="M8 16 17 7M9 7h8v8" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
  chat: <path d="M4 5h16v11H10l-4.5 4v-4H4Z" />,
  send: <path d="M12 19V5M6 11l6-6 6 6" />,
  lock: <path d="M7 11h10v8H7zM9 11V8.5a3 3 0 0 1 6 0V11" />,
  gift: <path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9C9 9 7.5 7.8 7.5 6.3S10.5 4 12 9c1.5-5 4.5-4.2 4.5-2.7S15 9 12 9Z" />,
};

export default function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <svg width="22" height="26" viewBox="22 12 56 76" aria-hidden="true">
        <path d="M55 15 25 55h25L40 85l35-40H55Z" fill="var(--accent)" />
      </svg>
      Venvio
    </span>
  );
}
