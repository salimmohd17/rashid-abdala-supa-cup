import { motion } from "framer-motion";

import {
  FaCalendarAlt,
  FaTag,
  FaUser,
} from "react-icons/fa";

export const ArticleHeader = ({ article }) => {
  return (
    <header>

      {/* Hero Image */}

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="group relative overflow-hidden rounded-3xl"
      >

        <img
          src={article.image}
          alt={article.title}
          className="h-[260px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[360px] lg:h-[500px]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      </motion.div>

      {/* Content */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8"
      >

        {/* Category */}

        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">

          <FaTag />

          {article.category}

        </span>

        {/* Title */}

        <h1 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>

        {/* Meta */}

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-500 sm:gap-8">

          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2">

            <FaUser className="text-amber-500" />

            <span>{article.author}</span>

          </div>

          <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2">

            <FaCalendarAlt className="text-amber-500" />

            <span>{article.date}</span>

          </div>

        </div>

      </motion.div>

    </header>
  );
};