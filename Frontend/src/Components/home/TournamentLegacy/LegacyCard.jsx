import { motion } from "framer-motion";
import { FaTrophy, FaMapMarkerAlt } from "react-icons/fa";

export const LegacyCard = ({ legacy, index = 0 }) => {
  const {
    year,
    champion,
    runnerUp,
    finalScore,
    venue,
  } = legacy;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
      }}
      whileHover={{ y: -6 }}
      className="group h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-2xl"
    >
      {/* Trophy */}
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100">
        <FaTrophy className="text-2xl text-amber-500" />
      </div>

      {/* Divider */}
      <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-amber-400"></div>

      {/* Year */}
      <h3 className="mt-4 text-center text-2xl font-bold text-slate-900">
        {year}
      </h3>

      {/* Champion */}
      <div className="mt-5 flex flex-col items-center">
        <img
          src={champion.logo}
          alt={champion.name}
          className="h-16 w-16 rounded-full border-4 border-amber-100 object-cover"
        />

        <p className="mt-3 text-lg font-bold text-slate-900">
          {champion.name}
        </p>

        <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
          Champion
        </span>
      </div>

      {/* Match Details */}
      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">Runner-up</span>

          <span className="font-semibold text-slate-700">
            {runnerUp.name}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">Final Score</span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-800">
            {finalScore}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm text-slate-500">
            <FaMapMarkerAlt className="text-amber-500" />
            Venue
          </span>

          <span className="text-right text-sm font-medium text-slate-700">
            {venue}
          </span>
        </div>
      </div>
    </motion.article>
  );
};