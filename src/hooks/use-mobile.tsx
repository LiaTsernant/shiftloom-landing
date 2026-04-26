import * as React from "react";

// Matches Tailwind's "md" breakpoint — screens narrower than this are "mobile".
const MOBILE_BREAKPOINT = 768;

// Custom hook that returns true when the viewport is below 768 px wide.
// Hooks are plain functions whose names start with "use" — they can hold state
// and side-effects just like a component, but they return a value instead of JSX.
export function useIsMobile() {
  // Start as undefined so server-rendered HTML doesn't assume a screen size.
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    // matchMedia is the browser API for CSS media queries in JavaScript.
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    // "change" fires whenever the viewport crosses the breakpoint threshold.
    mql.addEventListener("change", onChange);
    // Set the initial value immediately (before any resize event).
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // !! converts undefined → false so callers always receive a boolean.
  return !!isMobile;
}
