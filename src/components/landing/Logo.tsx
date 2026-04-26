import Link from "next/link";

interface LogoProps {
  onClick?: () => void;  // optional — only Header passes this to scroll-to-top
  className?: string;    // lets callers append extra Tailwind classes (e.g. flex-shrink-0)
}

// Logo is kept as a separate component so both Header and Footer share
// identical markup without duplicating it.
// The visual mark is CSS-only (sl-logo-mark) — no image file needed.
const Logo = ({ onClick, className = "" }: LogoProps) => (
  // Next.js <Link> renders a proper <a> tag and handles client-side navigation.
  <Link href="/" className={`sl-logo ${className}`.trim()} onClick={onClick}>
    <div className="sl-logo-mark" />
    <span className="sl-logo-text">Shiftloom</span>
  </Link>
);

export default Logo;
