"use client";

export default function ViewSwitcher({ view, onChange, disabled = false }) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => !disabled && onChange("grid")}
        disabled={disabled}
        className="p-2 w-12 h-12 bg-white hover:bg-gray-200"
      >
        <img
          src={view === "grid" ? "/images/gridactive.svg" : "/images/grid.svg"}
          alt="Grid"
        />
      </button>
      <button
        onClick={() => !disabled && onChange("list")}
        disabled={disabled}
        className="p-2 w-12 h-12 bg-white hover:bg-gray-200"
      >
        <img
          src={view === "list" ? "/images/listactive.svg" : "/images/list.svg"}
          alt="List"
        />
      </button>
    </div>
  );
}