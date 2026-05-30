const BADGE_VARIANTS = {
  blue: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800",
  green:
    "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400",
  amber:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400",
  red: "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400",
  purple:
    "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400",
  gray: "bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400",
};

export default function Badge({ children, variant = "gray" }) {
  return (
    <>
      <span
        className={`inline-flex text-xs px-2.5 py-0.5 rounded-full border font-medium ${BADGE_VARIANTS[variant]}`}
      >
        {children}
      </span>
    </>
  );
}
