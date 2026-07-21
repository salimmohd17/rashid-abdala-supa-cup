import { motion } from "framer-motion";

import { NewsGrid } from ".";

export const RelatedNews = ({
  articles,
  currentArticle,
}) => {
  const related = articles
    .filter(
      (article) =>
        article.slug !== currentArticle.slug &&
        article.category === currentArticle.category &&
        article.published
    )
    .slice(0, 3);

  const fallback =
    related.length < 3
      ? articles
          .filter(
            (article) =>
              article.slug !== currentArticle.slug &&
              !related.some(
                (item) => item.id === article.id
              ) &&
              article.published
          )
          .slice(0, 3 - related.length)
      : [];

  const relatedArticles = [
    ...related,
    ...fallback,
  ];

  if (!relatedArticles.length) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mt-20"
    >
      <div className="mb-8 flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold text-slate-900">
            Related News
          </h2>

          <p className="mt-2 text-slate-500">
            More stories you may enjoy.
          </p>

        </div>

      </div>

      <NewsGrid
        articles={relatedArticles}
      />

    </motion.section>
  );
};