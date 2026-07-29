"use client";

import { useState, useEffect, useRef } from "react";

export default function useStickyHeader(threshold = 0) {
  const [isFixed, setIsFixed] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const pastThreshold = currentScrollY > threshold;
        const isScrollingUp = currentScrollY < lastScrollY.current;
        const isScrollingDown = currentScrollY > lastScrollY.current;

        setIsFixed(pastThreshold);

        if (!pastThreshold) {
          setIsVisible(true);
        } else if (isScrollingUp) {
          setIsVisible(true);
        } else if (isScrollingDown) {
          setIsVisible(false);
        }

        lastScrollY.current = currentScrollY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return { isFixed, isVisible };
}