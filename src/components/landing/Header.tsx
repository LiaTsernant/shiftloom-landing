'use client';

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

// A small reusable button extracted to avoid repeating the same JSX in both the
// desktop nav and the mobile drawer. `fullWidth` stretches it edge-to-edge on mobile.
const BookDemoButton = ({ onClick, fullWidth = false }: { onClick: () => void; fullWidth?: boolean }) => (
  <button onClick={onClick} className={`sl-demo-btn${fullWidth ? " sl-demo-btn--full" : ""}`}>
    Demo
  </button>
);

const Header = () => {
  // isScrolled drives a CSS class that adds a background/shadow once the user scrolls.
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // usePathname returns the current URL path (e.g. "/" or "/contact").
  const pathname = usePathname();

  // Attach a scroll listener when the component mounts; remove it when it unmounts.
  // The empty [] dependency array means this runs exactly once after the first render.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    // Returning a cleanup function prevents memory leaks when the component is removed.
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu automatically whenever the user navigates to a new page.
  useEffect(() => { setIsMobileMenuOpen(false); }, [pathname]);

  // Opens the demo in a new tab; noopener,noreferrer is a security best practice
  // that prevents the new tab from accessing this window via window.opener.
  const handleSeeDemo = () => window.open("/dashboard", "_blank", "noopener,noreferrer");

  return (
    <>
      {/* z-[998] keeps the header above all page content but below the mobile drawer. */}
      <header className={`fixed top-0 left-0 right-0 z-[998] transition-all duration-300 sl-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="sl-header-inner">
          {/* Clicking the logo scrolls back to the top of the page smoothly. */}
          <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

          {/* hidden lg:flex — invisible on small screens, flex row on large screens (≥1024px). */}
          <div className="hidden lg:flex items-center">
            <BookDemoButton onClick={handleSeeDemo} />
          </div>

          {/* lg:hidden — visible only on small screens; toggles the mobile drawer. */}
          <div className="lg:hidden flex items-center">
            <button
              className="sl-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer — only rendered when the hamburger is open.
          z-[999] places it above the header so it slides over it. */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed left-0 right-0 z-[999] sl-mobile-menu">
          <BookDemoButton onClick={() => { setIsMobileMenuOpen(false); handleSeeDemo(); }} fullWidth />
        </div>
      )}
    </>
  );
};

export default Header;
