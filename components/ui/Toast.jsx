"use client";

import { useEffect, useState } from "react";

const TYPE_STYLES = {
  success: "bg-green-600",
  error: "bg-red-600",
  info: "bg-blue-600",
};

export default function Toast({ message, type = "success", onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={`text-white text-xs font-small rounded-xl shadow-lg px-4 py-3 flex items-center gap-3 min-w-[240px] max-w-[300px] transition-all duration-300 ${
        TYPE_STYLES[type] || TYPE_STYLES.success
      } ${visible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
    >
      <span className="flex-1">{message}</span>
      <button
        onClick={onClose}
        aria-label="Закрити"
        className="text-white/80 hover:text-white text-lg leading-none"
      >
        ×
      </button>
    </div>
  );
}