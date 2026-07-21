import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const MatchCard = ({ match, index }) => {
  const {
    id,
    stage,
    teamOne,
    teamTwo,
    date,
    time,
    venue,
    status,
  } = match;

  const statusStyles = {
    Upcoming: "bg-blue-100 text-blue-700",
    Live: "bg-red-100 text-red-700",
    Finished: "bg-green-100 text-green-700",
  };

  const detailClass = "flex items-center gap-2 text-sm text-slate-600";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
      }}
      whileHover={{ y: -6 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl"
    >
      {/* Stage & Status */}
      <div className="mb-6 flex items-center justify-between">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {stage}
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
        >
          {status}
        </span>
      </div>

      {/* Teams */}
      <div className="flex items-center justify-between">

        {/* Home Team */}
        <div className="flex w-2/5 flex-col items-center text-center">
          <img
            src={teamOne.logo}
            alt={teamOne.name}
            className="mb-3 h-14 w-14 object-contain"
          />

          <h3 className="text-sm font-bold leading-5 text-slate-900">
            {teamOne.name}
          </h3>
        </div>

        {/* VS */}
        <div className="flex w-1/5 justify-center">
          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold tracking-wider text-amber-600">
            VS
          </span>
        </div>

        {/* Away Team */}
        <div className="flex w-2/5 flex-col items-center text-center">
          <img
            src={teamTwo.logo}
            alt={teamTwo.name}
            className="mb-3 h-14 w-14 object-contain"
          />

          <h3 className="text-sm font-bold leading-5 text-slate-900">
            {teamTwo.name}
          </h3>
        </div>

      </div>

      {/* Divider */}
      <div className="my-6 border-t border-slate-200" />

      {/* Match Details */}
      <div className="space-y-3">

        <div className={detailClass}>
          <FaCalendarAlt className="text-amber-500" />
          <span>{date}</span>
        </div>

        <div className={detailClass}>
          <FaClock className="text-amber-500" />
          <span>{time}</span>
        </div>

        <div className={detailClass}>
          <FaMapMarkerAlt className="text-amber-500" />
          <span>{venue}</span>
        </div>

      </div>

      {/* Button */}
      <NavLink
        to={`/matches/${id}`}
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-amber-600"
      >
        Match Details

        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </NavLink>
    </motion.article>
  );
};