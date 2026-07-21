import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";

export const NewsCard = ({ news, index = 0 }) => {
  const {
    title,
    slug,
    image,
    excerpt,
    category,
    date,
  } = news;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
      }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="space-y-4 p-6">
        {/* Category */}
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
          {category}
        </span>

        {/* Title */}
        <h3 className="line-clamp-2 text-xl font-bold leading-tight text-slate-900">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="line-clamp-3 leading-7 text-slate-600">
          {excerpt}
        </p>

        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <FaCalendarAlt className="text-amber-500" />
          <span>{date}</span>
        </div>

        {/* Read More */}
        <NavLink
          to={`/news/${slug}`}
          className="group/link inline-flex items-center gap-2 font-semibold text-amber-500 transition-colors duration-300 hover:text-amber-600"
        >
          Read More

          <FaArrowRight className="text-sm transition-transform duration-300 group-hover/link:translate-x-1" />
        </NavLink>
      </div>
    </motion.article>
  );
};