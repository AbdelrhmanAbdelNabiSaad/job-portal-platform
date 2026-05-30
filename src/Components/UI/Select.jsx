import { useState } from "react";

export default function Select({
  label,
  options,
  name,
  error,
  value,
  onChange,
  onBlur,
}) {
  const [showOptions, setShowOptions] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);

  const handleSelect = (option) => {
    onChange(option.value);
    setShowOptions(false);
  };

  return (
    <>
      <div className="space-y-1 relative">
        {label && (
          <label
            htmlFor={name}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        <div
          className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors 
            ${error ? "border-red-400 dark:border-red-600" : "border-gray-200 dark:border-gray-700"}
            `}
          onClick={() => setShowOptions(!showOptions)}
          onBlur={onBlur}
        >
          {selectedOption?.label || "Select Role"}
        </div>
        {showOptions && (
          <div className="border mt-1 bg-white absolute w-full z-10">
            {options.map((option) => (
              <div
                key={option.label}
                className="px-3 py-2  cursor-pointer bg-white dark:bg-gray-900 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 border-b border-b-gray-200 dark:border-b-gray-700"
                onClick={() => handleSelect(option)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    </>
  );
}
