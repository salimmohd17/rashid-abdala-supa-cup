import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaArrowRight,
  FaCalendarAlt,
  FaUser,
} from "react-icons/fa";

export const NewsCard = ({
  article,
  compact = false,
}) => {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
        compact ? "mx-auto max-w-sm" : ""
      }`}
    >
      {/* Image */}

      <Link
        to={`/news/${article.slug}`}
        className="relative block overflow-hidden"
      >
        <img
          src={article.image}
          alt={article.title}
          className={`w-full object-cover transition duration-700 group-hover:scale-110 ${
            compact ? "h-44" : "h-64"
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      </Link>

      {/* Content */}

      <div className={compact ? "p-5" : "p-6"}>
        {/* Category */}

        <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
          {article.category}
        </span>

        {/* Title */}

        <Link to={`/news/${article.slug}`}>
          <h3
            className={`mt-4 font-bold leading-tight text-slate-900 transition-colors duration-300 group-hover:text-amber-500 ${
              compact
                ? "text-lg"
                : "text-2xl"
            }`}
          >
            {article.title}
          </h3>
        </Link>

        {/* Excerpt */}

        <p
          className={`mt-3 leading-7 text-slate-600 ${
            compact
              ? "text-sm line-clamp-2"
              : "line-clamp-3"
          }`}
        >
          {article.excerpt}
        </p>

        {/* Meta */}

        <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-500">

          <div className="flex items-center gap-2">
            <FaUser className="text-amber-500" />
            <span>{article.author}</span>
          </div>

          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-amber-500" />
            <span>{article.date}</span>
          </div>

        </div>

        {/* Button */}

        <Link
          to={`/news/${article.slug}`}
          className="group mt-6 inline-flex items-center gap-2 font-semibold text-amber-500 transition duration-300 hover:text-amber-600"
        >
          Read More

          <FaArrowRight className="transition duration-300 group-hover:translate-x-1" />

        </Link>
      </div>
    </motion.article>
  );
};