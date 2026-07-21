import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaUser,
} from "react-icons/fa";

export const FeaturedNews = ({ article }) => {
  if (!article) return null;

  const {
    title,
    excerpt,
    image,
    category,
    author,
    date,
    slug,
  } = article;

  return (
    <motion.section
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="mb-16 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="grid lg:grid-cols-2">

        {/* Image */}

        <div className="group relative overflow-hidden">

          <img
            src={image}
            alt={title}
            className="h-full min-h-[380px] w-full object-cover transition duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

          <span className="absolute left-6 top-6 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow">
            Featured Story
          </span>

        </div>

        {/* Content */}

        <div className="flex flex-col justify-center p-8 lg:p-12">

          <span className="mb-4 inline-block w-fit rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
            {category}
          </span>

          <h2 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            {title}
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600 md:text-lg">
            {excerpt}
          </p>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">

            <div className="flex items-center gap-2">
              <FaUser className="text-amber-500" />
              <span>{author}</span>
            </div>

            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-amber-500" />
              <span>{date}</span>
            </div>

          </div>

          <div className="mt-10">

            <Link
              to={`/news/${slug}`}
              className="group inline-flex items-center gap-3 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-amber-600 hover:shadow-lg"
            >
              Read Full Story

              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />

            </Link>

          </div>

        </div>

      </div>
    </motion.section>
  );
};