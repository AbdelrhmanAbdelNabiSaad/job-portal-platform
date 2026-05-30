export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <>
      <div className="flex items-center justify-center gap-1 mt-8">
              <button
                  onClick={()=> onPageChange(currentPage - 1)}
          className={`px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors`}
        >
          Prev
        </button>
        {pages.map((page) => (
          <button
                key={page}
                onClick={()=> onPageChange(page)}
            className={`w-9 h-9 text-sm rounded-lg transition-colors ${page === currentPage ? "bg-blue-600 text-white font-medium" : "border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"}`}
          >
            {page}
          </button>
        ))}

              <button
                  onClick={()=> onPageChange(currentPage + 1)}
          className={`px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors`}
        >
          Next
        </button>
      </div>
    </>
  );
}
