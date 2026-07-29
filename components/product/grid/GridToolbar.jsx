"use client";

import ViewSwitcher from "./ViewSwitcher";
import SelectSort from "./SelectSort";
import TotalItems from "./TotalItems";

export default function GridToolbar({
  view,
  onViewChange,
  sortBy,
  onSortChange,
  disabled = false,
  totalItems,
  startIndex,
  endIndex
}) {
  return (
    <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
      <div className="flex items-center gap-4">
        <ViewSwitcher view={view} onChange={onViewChange} disabled={disabled} />
        <SelectSort value={sortBy} onChange={onSortChange} disabled={disabled} />
      </div>
      <TotalItems
        totalItems={totalItems}
        startIndex={startIndex}
        endIndex={endIndex}
      />
    </div>
  );
}