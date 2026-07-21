import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import { news } from "../../../data/news";
import { NewsGrid } from "../../news";
import { SectionHeader } from "../../Shared";

export const LatestNews = () => {
  const latestNews = news
    .filter((article) => article.home && article.published)
    .slice(0, 3);

  return (
    <motion.section
      className="bg-slate-50 py-20"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <SectionHeader
          title="Latest News"
          description="Stay updated with the latest stories, announcements, match reports, and tournament highlights."
        />

        {/* News Grid */}
        <div className="mt-12">
          <NewsGrid articles={latestNews} compact />
        </div>

        {/* View All Button */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/news"
            className="group inline-flex items-center gap-2 rounded-xl border border-amber-500 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-500 hover:text-white"
          >
            View All News

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.section>
  );
};