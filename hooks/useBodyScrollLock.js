"use client";

import { useEffect } from "react";

export default function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return;

    const htmlOriginalOverflow = document.documentElement.style.overflow;
    const bodyOriginalOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = htmlOriginalOverflow;
      document.body.style.overflow = bodyOriginalOverflow;
    };
  }, [locked]);
}