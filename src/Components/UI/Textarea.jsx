export default function Textarea({
  label,
  name,
  error,
  value,
  onChange,
  onBlur,
  className = "",
  ...props
}) {
  return (
    <>
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={name}
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        <textarea
          rows={4}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${className}
          ${error ? "border-red-400 dark:border-red-600" : "border-gray-200 dark:border-gray-700"}
          `}
          id={name}
          {...props}
        ></textarea>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    </>
  );
}
