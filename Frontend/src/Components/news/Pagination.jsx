import { motion } from "framer-motion";
import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const pages = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);
  }

  return (
    <motion.nav
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="mt-14 flex flex-wrap items-center justify-center gap-2"
    >
      {/* Previous */}

      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 font-medium text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:text-amber-500 hover:shadow-md disabled:pointer-events-none disabled:opacity-40"
      >
        <FaChevronLeft />

        <span className="hidden sm:inline">
          Previous
        </span>
      </button>

      {/* Page Numbers */}

      {pages.map((page, index) =>
        page === "..." ? (
          <span
            key={`dots-${index}`}
            className="px-2 text-lg font-bold text-slate-400"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`
              h-10 w-10 rounded-xl text-sm font-semibold transition-all duration-300
              ${
                currentPage === page
                  ? "scale-105 bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/40"
                  : "border border-slate-200 bg-white text-slate-700 hover:-translate-y-1 hover:border-amber-500 hover:text-amber-500 hover:shadow-md"
              }
            `}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 font-medium text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:text-amber-500 hover:shadow-md disabled:pointer-events-none disabled:opacity-40"
      >
        <span className="hidden sm:inline">
          Next
        </span>

        <FaChevronRight />
      </button>
    </motion.nav>
  );
};