import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { teams as staticTeams } from "../../data/matches";
import { fixtures as staticFixtures } from "../../data/matches";
import { tournament } from "../../data/matches";
import { useTournament } from "../../context/TournamentContext";

import {
  FaArrowRight,
  FaCalendarAlt,
  FaFutbol,
  FaTrophy,
} from "react-icons/fa";

export const Sidebar = ({ latestNews }) => {
  const { matches: contextMatches, teams: contextTeams } = useTournament();

  const activeTeams = contextTeams || staticTeams;
  const activeMatches = contextMatches || staticFixtures;

  const breakingNews = latestNews.filter(
    (article) => article.breaking
  );
  const totalTeams = activeTeams.length;

  const totalPlayers = activeTeams.reduce(
    (total, team) => total + (team.squadSize || 0),
    0
  );

  const upcomingMatch = activeMatches.find(
    (match) => match.status === "Upcoming" || match.status === "Scheduled"
  );

  return (
    <aside className="space-y-8 lg:sticky lg:top-28">
      {/* ================= Breaking News ================= */}
      {breakingNews.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-red-200 bg-red-50 p-6 shadow-sm"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Breaking
            </span>

            <div className="h-px flex-1 bg-red-200" />
          </div>

          <div className="space-y-6">
            {breakingNews.slice(0, 2).map((article) => (
              <Link
                key={article.id}
                to={`/news/${article.slug}`}
                className="block rounded-xl transition hover:bg-red-100/60 p-2"
              >
                <h3 className="font-semibold leading-7 text-slate-900 transition hover:text-red-600">
                  {article.title}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <FaCalendarAlt className="text-red-500" />
                  {article.date}
                </p>
              </Link>
            ))}
          </div>
        </motion.section>
      )}

      {/* ================= Latest News ================= */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="mb-6 text-xl font-bold text-slate-900">
          Latest News
        </h2>

        <div className="space-y-6">
          {latestNews.slice(0, 5).map((article) => (
            <Link
              key={article.id}
              to={`/news/${article.slug}`}
              className="group flex gap-4 rounded-xl p-2 transition hover:bg-slate-50"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-20 w-20 object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div>
                <h3 className="line-clamp-2 font-semibold leading-6 text-slate-900 transition group-hover:text-amber-500">
                  {article.title}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <FaCalendarAlt className="text-amber-500" />
                  {article.date}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* ================= Tournament ================= */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-lg"
      >
        <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">
          <FaTrophy className="text-amber-400" />
          Tournament
        </h2>

        <div className="space-y-4 text-slate-300">
          <div className="flex justify-between">
            <span>Edition</span>
            <span className="font-medium text-white">
              {tournament.edition}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Teams</span>
            <span className="font-medium text-white">
              {totalTeams}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Players</span>
            <span className="font-medium text-white">
              {totalPlayers}
            </span>
          </div>

          <div className="flex justify-between">
            <span>County</span>
            <span className="font-medium text-white">
              {tournament.county}
            </span>
          </div>
        </div>

        <Link
          to="/about"
          className="group mt-6 inline-flex items-center gap-2 font-semibold text-amber-400 transition hover:text-amber-300"
        >
          Learn More
          <FaArrowRight className="transition duration-300 group-hover:translate-x-1" />
        </Link>
      </motion.section>

      {/* ================= Upcoming Match ================= */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm"
      >
        <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-slate-900">
          <FaFutbol className="text-amber-500" />
          Upcoming Match
        </h2>

        <div className="text-center">
          {upcomingMatch ? (
            <>
              <p className="text-lg font-bold text-slate-900">
                {upcomingMatch.teamOne?.name}
              </p>

              <div className="my-5 flex justify-center">
                <span className="rounded-full bg-amber-500 px-4 py-2 text-white font-bold">
                  VS
                </span>
              </div>

              <p className="text-lg font-bold text-slate-900">
                {upcomingMatch.teamTwo?.name}
              </p>

              <div className="my-6 h-px bg-amber-200" />

              <p>{upcomingMatch.date}</p>
              <p className="mt-2">{upcomingMatch.venue}</p>
            </>
          ) : (
            <p className="text-center text-slate-500">
              No upcoming matches.
            </p>
          )}
        </div>
      </motion.section>
    </aside>
  );
};