import { useState, useEffect } from "react";

function getState() {
  const w = typeof window !== "undefined" ? window.innerWidth : 1200;
  return {
    isMobile: w < 768,
    isTablet: w >= 768 && w < 1024,
    isDesktop: w >= 1024,
    width: w,
  };
}

export function useBreakpoint() {
  const [bp, setBp] = useState(getState);
  useEffect(() => {
    const handler = () => setBp(getState());
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return bp;
}
