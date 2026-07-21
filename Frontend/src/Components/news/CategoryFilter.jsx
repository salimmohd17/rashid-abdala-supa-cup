import { motion } from "framer-motion";

export const CategoryFilter = ({
  categories,
  categoryCounts,
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mb-10"
    >

      {/* Heading */}

      <div className="mb-4 flex items-center justify-between">

        <h2 className="text-lg font-bold text-slate-900">
          Browse by Category
        </h2>

        <span className="text-sm text-slate-500">
          {categoryCounts.All} Articles
        </span>

      </div>

      {/* Categories */}

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">

        {categories.map((category) => {
          const active = activeCategory === category;

          return (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`
                whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold
                transition-all duration-300
                ${
                  active
                    ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                    : "bg-slate-100 text-slate-700 hover:-translate-y-0.5 hover:bg-amber-100 hover:text-amber-600"
                }
              `}
            >
              <span className="flex items-center gap-2">
                {category}

                <span
                  className={`
                    rounded-full px-2 py-0.5 text-xs font-bold
                    ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-white text-slate-600"
                    }
                  `}
                >
                  {categoryCounts?.[category] ?? 0}
                </span>
              </span>
            </button>
          );
        })}

      </div>

    </motion.section>
  );
};