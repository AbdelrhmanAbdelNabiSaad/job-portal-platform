export default function Card({ children, className = " " ,...props}) {
  return (
    <>
      <div
        className={`my-3 bg-white dark:bg-gray-900 rounded-xl ${className}`}
      {...props}
          >
        {children}
      </div>
    </>
  );
}

// ابقي ابعتهم كلاس 
// border border-gray-200 dark:border-gray-800 rounded-xl