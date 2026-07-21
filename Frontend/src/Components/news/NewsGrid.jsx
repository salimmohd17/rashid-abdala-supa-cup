import { motion } from "framer-motion";

import { NewsCard } from ".";

export const NewsGrid = ({
  articles,
  compact = false,
}) => {
  if (!articles.length) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white">
        <div className="text-center">

          <h3 className="text-2xl font-bold text-slate-900">
            No News Found
          </h3>

          <p className="mt-3 text-slate-500">
            There are no news articles in this category yet.
          </p>

        </div>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className={
        compact
          ? "grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          : "grid grid-cols-1 gap-8 md:grid-cols-2"
      }
    >
      {articles.map((article, index) => (
        <motion.div
          key={article.id}
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: index * 0.08,
          }}
        >
          <NewsCard
            article={article}
            compact={compact}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};