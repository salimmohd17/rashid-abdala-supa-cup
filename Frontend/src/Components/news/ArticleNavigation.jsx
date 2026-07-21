import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

export const ArticleNavigation = ({
  previous,
  next,
}) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="mt-20 grid gap-6 md:grid-cols-2"
    >

      {/* Previous */}

      {previous ? (
        <Link
          to={`/news/${previous.slug}`}
          className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:shadow-lg"
        >

          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-amber-500">

            <FaArrowLeft />

            Previous Article

          </div>

          <h3 className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-amber-500">
            {previous.title}
          </h3>

        </Link>
      ) : (
        <div />
      )}

      {/* Next */}

      {next ? (
        <Link
          to={`/news/${next.slug}`}
          className="group rounded-2xl border border-slate-200 bg-white p-6 text-right transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:shadow-lg"
        >

          <div className="mb-3 flex items-center justify-end gap-2 text-sm font-semibold text-amber-500">

            Next Article

            <FaArrowRight />

          </div>

          <h3 className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-amber-500">
            {next.title}
          </h3>

        </Link>
      ) : (
        <div />
      )}

    </motion.section>
  );
};