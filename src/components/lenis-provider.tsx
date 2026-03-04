"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

/**
 * LenisProvider Component
 *
 * Provides smooth scrolling functionality across the entire application
 * using the Lenis library. It should be wrapped around the root layout
 * children.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
