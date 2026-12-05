import Link from "next/link";

/** Puppy-head mark: floppy ears, button nose, little tongue. */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#B4532A" />
      <path d="M14 20c-4 3-6 13-3 21 2 5 7 4 9-1l3-14c0-6-5-9-9-6z" fill="#5C2A14" />
      <path d="M50 20c4 3 6 13 3 21-2 5-7 4-9-1l-3-14c0-6 5-9 9-6z" fill="#5C2A14" />
      <path d="M32 15c-10 0-16 7-16 17 0 9 7 17 16 17s16-8 16-17c0-10-6-17-16-17z" fill="#F7E6CC" />
      <ellipse cx="32" cy="38" rx="9" ry="7" fill="#FFF8EC" />
      <circle cx="25.5" cy="30" r="2.6" fill="#221C17" />
      <circle cx="38.5" cy="30" r="2.6" fill="#221C17" />
      <circle cx="26.3" cy="29.2" r=".8" fill="#fff" />
      <circle cx="39.3" cy="29.2" r=".8" fill="#fff" />
      <path d="M28.5 35.5c0-1.6 1.6-2.5 3.5-2.5s3.5.9 3.5 2.5-1.8 2.8-3.5 2.8-3.5-1.2-3.5-2.8z" fill="#221C17" />
      <path d="M32 38.3v2.2M28.6 41c1.8 1.6 5 1.6 6.8 0" stroke="#221C17" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M30.6 41.8c0 2.6 2.8 2.6 2.8 0" fill="#E86A6A" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="aqquepets home" style={light ? { color: "#fff" } : undefined}>
      <LogoMark />
      <span className="logo-word">
        aqque<span>pets</span>
      </span>
    </Link>
  );
}
