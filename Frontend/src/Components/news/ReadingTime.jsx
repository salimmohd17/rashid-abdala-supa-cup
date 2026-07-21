import { motion } from "framer-motion";
import { FaClock } from "react-icons/fa";

export const ReadingTime = ({ content = "" }) => {
  const words = content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(
    1,
    Math.ceil(words / 200)
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="mt-8"
    >
      <div className="inline-flex items-center gap-3 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-slate-600">

        <FaClock className="text-amber-500" />

        <span>
          {minutes} min read
        </span>

      </div>
    </motion.div>
  );
};