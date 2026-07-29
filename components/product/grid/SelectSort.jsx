"use client";

export const SORT_OPTIONS = [
  { value: "default", label: "Сортувати за ID" },
  { value: "price-asc", label: "За низькою ціною" },
  { value: "price-desc", label: "За високою ціною" },
  { value: "name", label: "За назвою товара" },
  { value: "oldprice", label: "За акційною ціною" },
  { value: "hits", label: "За популярністю" },
  { value: "in-stock", label: "За наявністю" },
];

export default function SelectSort({ value, onChange, disabled = false }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="border rounded-xl cursor-pointer px-3 py-2 text-sm bg-white"
    >
      {SORT_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}