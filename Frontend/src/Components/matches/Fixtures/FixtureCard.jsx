import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaArrowRight,
  FaPlay,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

import { TeamLogo } from "../../Shared";
import { useTournament } from "../../../context/TournamentContext";

const statusStyles = {
  Upcoming: "bg-green-100 text-green-700",
  Live: "bg-red-100 text-red-700 animate-pulse",
  Finished: "bg-blue-100 text-blue-700",
  Postponed: "bg-orange-100 text-orange-700",
};

export const FixtureCard = ({ fixture }) => {
  const { streams = [] } = useTournament();
  const linkedStream = streams.find(
    (s) => s.matchId !== null && String(s.matchId) === String(fixture.id)
  );
  const isLive =
    fixture.status === "Live" || linkedStream?.status === "Live";
  const hasReplay =
    !isLive &&
    Boolean(
      fixture.replayUrl ||
        (linkedStream?.status === "Recorded" &&
          (linkedStream?.replayUrl || linkedStream?.streamUrl))
    );

  const effectiveStatus = isLive ? "Live" : fixture.status;
  const statusClass =
    statusStyles[effectiveStatus] ||
    "bg-slate-100 text-slate-600";

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-2xl"
    >
      {/* Top Accent */}

      <div className="h-1 w-full bg-amber-500" />

      {/* Header */}

      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
          {fixture.stage}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}
        >
          {isLive && (
            <span className="h-2 w-2 rounded-full bg-red-600" />
          )}
          {effectiveStatus}
        </span>
      </div>

      {/* Teams */}

      <div className="grid grid-cols-3 items-center px-6 py-8">
        <div className="flex flex-col items-center">
          <TeamLogo
          src={fixture.teamOne.logo}
          alt={fixture.teamOne.name}
          variant="fixture"
        />

          <h3 className="mt-4 text-center text-base font-bold text-slate-900">
            {fixture.teamOne.name}
          </h3>
        </div>

        {/* VS */}

        <div className="flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-amber-100 bg-amber-50 text-lg font-extrabold text-amber-600 shadow-sm">
            VS
          </div>
        </div>

        <div className="flex flex-col items-center">
          <TeamLogo
            src={fixture.teamTwo.logo}
            alt={fixture.teamTwo.name}
          />

          <h3 className="mt-4 text-center text-base font-bold text-slate-900">
            {fixture.teamTwo.name}
          </h3>
        </div>
      </div>

      {/* Match Info */}

      <div className="space-y-4 border-t border-slate-100 px-6 py-5 text-sm text-slate-600">
        <div className="flex items-center gap-3">
          <FaCalendarAlt className="text-amber-500" />
          <span>{fixture.date}</span>
        </div>

        <div className="flex items-center gap-3">
          <FaClock className="text-amber-500" />
          <span>{fixture.time}</span>
        </div>

        <div className="flex items-center gap-3">
          <FaMapMarkerAlt className="text-amber-500" />
          <span>{fixture.venue}</span>
        </div>
      </div>

      {/* Button */}

      <div className="p-6 pt-0">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <NavLink
            to={`/matches/${fixture.id}`}
            className={`group flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white transition-all duration-300 ${
              isLive
                ? "bg-red-600 hover:bg-red-700"
                : "bg-amber-500 hover:bg-amber-600"
            }`}
          >
            {isLive ? (
              <>
                <FaPlay className="text-xs" />
                Watch Live
              </>
            ) : hasReplay ? (
              <>
                <FaPlay className="text-xs" />
                Watch Replay
              </>
            ) : (
              <>
                Match Details
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </NavLink>
        </motion.div>
      </div>
    </motion.article>
  );
};