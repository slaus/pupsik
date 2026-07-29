"use client";

import { useState, useEffect } from "react";
import useScrollUpAfterThreshold from "@/hooks/useScrollUpAfterThreshold";

export default function ScrollToTopButton() {
  const [threshold, setThreshold] = useState(0);

  useEffect(() => {
    setThreshold(window.innerHeight);
  }, []);

  const visible = useScrollUpAfterThreshold(threshold);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={handleClick}
      aria-label="Прогорнути наверх"
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
    >
      ▲
    </button>
  );
}