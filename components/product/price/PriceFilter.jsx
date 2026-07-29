"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { formatPrice } from "@/lib/utils";

export default function PriceFilter({
  priceMin,
  priceMax,
  selectedMinPrice,
  selectedMaxPrice,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialMin = selectedMinPrice ?? priceMin;

  const initialMax = selectedMaxPrice ?? priceMax;

  const [minVal, setMinVal] = useState(initialMin);
  const [maxVal, setMaxVal] = useState(initialMax);

  useEffect(() => {
    setMinVal(selectedMinPrice ?? priceMin);
    setMaxVal(selectedMaxPrice ?? priceMax);
  }, [priceMin, priceMax, selectedMinPrice, selectedMaxPrice]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (minVal === priceMin) params.delete("minPrice");
      else params.set("minPrice", minVal);

      if (maxVal === priceMax) params.delete("maxPrice");
      else params.set("maxPrice", maxVal);
      router.replace(`${pathname}?${params.toString()}`);
    }, 500);
    return () => clearTimeout(timer);
  }, [minVal, maxVal, pathname, router, searchParams]);

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxVal);

    setMinVal(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minVal);

    setMaxVal(value);
  };

  const handleReset = () => {
    setMinVal(priceMin);
    setMaxVal(priceMax);
  };

  const isDefault = minVal === priceMin && maxVal === priceMax;

  const minPercent = ((minVal - priceMin) / (priceMax - priceMin || 1)) * 100;
  const maxPercent = ((maxVal - priceMin) / (priceMax - priceMin || 1)) * 100;

  return (
    <div className="w-full pb-3 bg-white rounded-xl shadow-sm">
      <div className="relative h-2 w-full bg-gray-200 rounded-lg">
        <div
          className="absolute h-2 bg-blue-300 rounded-lg left-0 right-0"
          style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
        />
        <input
          type="range"
          min={priceMin}
          max={priceMax}
          step={1}
          value={minVal}
          onChange={handleMinChange}
          className="absolute pointer-events-none appearance-none z-20 h-2 w-full bg-transparent
            [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110
            [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-blue-500 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-md"
        />
        <input
          type="range"
          min={priceMin}
          max={priceMax}
          step={1}
          value={maxVal}
          onChange={handleMaxChange}
          className="absolute pointer-events-none appearance-none z-20 h-2 w-full bg-transparent
            [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110
            [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-blue-500 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-md"
        />
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="text-xs text-blue-500">
          від <span className="font-extrabold">{formatPrice(minVal)} ₴</span>
        </div>
        <div className="text-xs text-blue-500">
          до <span className="font-extrabold">{formatPrice(maxVal)} ₴</span>
        </div>
      </div>
      <div className="w-full flex justify-center">
          <button
            onClick={handleReset}
            disabled={isDefault}
            className="mx-auto px-2 py-1 text-xs rounded-lg text-white bg-green-500 hover:bg-green-600 disabled:opacity-40 hover:disabled:bg-green-500 transition"
          >
            Очистити фільтр
          </button>
      </div>
    </div>
  );
}
