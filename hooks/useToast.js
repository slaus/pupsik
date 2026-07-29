"use client";

import { useContext } from "react";
import { ToastContext } from "@/components/providers/ToastProvider";

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    return {
      addToast: () => {},
    };
  }
  return context;
}