import { SORT_ORDERS, type SortOrder } from "../shared/interfaces/sorting";

interface SortDropdownProps {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
}

const sortLabels: Record<SortOrder, string> = {
  [SORT_ORDERS.Recommended]: "Recommended",
  [SORT_ORDERS.PriceLowToHigh]: "Price: Low to High",
  [SORT_ORDERS.PriceHighToLow]: "Price: High to Low",
  [SORT_ORDERS.LargestDiscount]: "Largest Discount",
};

export const SortDropdown = ({ value, onChange }: SortDropdownProps) => {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="sort-select" className="font-medium text-gray-700">
        Sort by:
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) as SortOrder)}
        className="px-4 py-2 border border-gray-300 rounded-md bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {Object.entries(SORT_ORDERS).map(([key, sortValue]) => (
          <option key={key} value={sortValue}>
            {sortLabels[sortValue]}
          </option>
        ))}
      </select>
    </div>
  );
};
