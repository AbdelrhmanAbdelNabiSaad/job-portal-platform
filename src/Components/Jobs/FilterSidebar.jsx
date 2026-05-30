import Select from "../UI/Select";

const TYPE_OPTIONS = [
  { value: "All", label: "All" },
  { value: "Full-time", label: "Full-Time" },
  { value: "Part-time", label: "Part-Time" },
  { value: "Freelance", label: "Freelance" },
];
const MODE_OPTIONS = [
  { value: "All", label: "All" },
  { value: "Remote", label: "Remote" },
  { value: "On-site", label: "On-Site" },
  { value: "Hybrid", label: "Hybrid" },
];
const LEVEL_OPTIONS = [
  { value: "All", label: "All" },
  { value: "Junior", label: "Junior" },
  { value: "Mid", label: "Mid" },
  { value: "Senior", label: "Senior" },
];

export default function FilterSidebar({
  typeFilter,
  onTypeChange,
  modeFilter,
  onModeChange,
  levelFilter,
  onLevelChange,
  totalCount,
}) {

    const isFiltered = typeFilter !== 'All' || modeFilter !== 'All' || levelFilter !== 'All';

    function resetAll() {
        onTypeChange('All');
        onModeChange('All');
        onLevelChange('All');
    }

  return (
    <>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Filters
          </h2>
          {isFiltered && (
            <button onClick={resetAll} className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
              Reset All
            </button>
          )}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {totalCount} {totalCount === 1 ? "Job" : "Jobs"} Found
        </p>
        <div>
          <Select
            label={"Job Type"}
            options={TYPE_OPTIONS}
            value={typeFilter}
            onChange={onTypeChange}
          />
        </div>
        <div>
          <Select
            label={"Work Mode"}
            options={MODE_OPTIONS}
            value={modeFilter}
            onChange={onModeChange}
          />
        </div>
        <div>
          <Select
            label={"Experience Level"}
            options={LEVEL_OPTIONS}
            value={levelFilter}
            onChange={onLevelChange}
          />
        </div>
      </div>
    </>
  );
}
