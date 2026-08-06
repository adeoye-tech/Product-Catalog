import FilterBar from "..components/FilterBar";
interface FilterBarProps {
  onFilter: (category: string) => void;
}

function FilterBar({ onFilter }: FilterBarProps) {
  return (
    <div className="filter-bar">
      <button onClick={() => onFilter("All")}>
        All
      </button>

      <button onClick={() => onFilter("Electronics")}>
        Electronics
      </button>

      <button onClick={() => onFilter("Fashion")}>
        Fashion
      </button>
    </div>
  );
}

export default FilterBar;