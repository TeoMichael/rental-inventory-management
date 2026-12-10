/** Keyline's mark: a house with a keyhole, matching the favicon. */
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="brand-mark"
    >
      <rect width="32" height="32" rx="8" fill="var(--accent)" />
      <path
        d="M8.5 15.5 16 9l7.5 6.5v8h-15z"
        fill="none"
        stroke="#fff"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="17.2" r="2.1" fill="#fff" />
      <rect x="15" y="18.2" width="2" height="3.4" rx=".6" fill="#fff" />
    </svg>
  );
}
