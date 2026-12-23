import React from "react";
import { Link } from "react-router-dom";
import { FaUsers, FaFutbol, FaCalendarAlt, FaTrophy, FaArrowRight, FaEdit, FaBroadcastTower } from "react-icons/fa";
import { useTournament } from "../../../context/TournamentContext";

export const DashboardOverview = () => {
  const { matches, teams, playersList, streams = [] } = useTournament();
  const liveBroadcastsCount = streams.filter((s) => s.status === "Live").length;

  const finishedMatches = matches.filter((m) => m.status === "Finished");
  const upcomingMatches = matches.filter((m) => m.status === "Upcoming" || m.status === "Scheduled");

  const totalGoals = finishedMatches.reduce((acc, m) => acc + (m.scoreOne || 0) + (m.scoreTwo || 0), 0);

  return (
    <div className="space-y-8">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Teams</p>
              <h3 className="text-3xl font-black text-white mt-2">{teams.length}</h3>
            </div>
            <div className="h-12 w-12 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center text-2xl">
              <FaUsers />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400">
            Registered tournament clubs
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Matches Played</p>
              <h3 className="text-3xl font-black text-white mt-2">{finishedMatches.length}</h3>
            </div>
            <div className="h-12 w-12 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center text-2xl">
              <FaFutbol />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400">
            {upcomingMatches.length} fixtures remaining
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Goals</p>
              <h3 className="text-3xl font-black text-white mt-2">{totalGoals}</h3>
            </div>
            <div className="h-12 w-12 bg-green-500/10 text-green-400 rounded-xl flex items-center justify-center text-2xl">
              <FaTrophy />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400">
            Across all finished matches
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Squad Players</p>
              <h3 className="text-3xl font-black text-white mt-2">{playersList.length}</h3>
            </div>
            <div className="h-12 w-12 bg-purple-500/10 text-purple-400 rounded-xl flex items-center justify-center text-2xl">
              <FaCalendarAlt />
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400">
            Registered roster players
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Finished Matches */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-white">Recent Finished Matches</h3>
            <Link
              to="/admin/matches"
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5"
            >
              Manage Matches <FaArrowRight />
            </Link>
          </div>

          <div className="space-y-4">
            {finishedMatches.slice(0, 5).map((match) => (
              <div
                key={match.id}
                className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold px-2.5 py-1 bg-green-500/10 text-green-400 rounded-lg">
                    {match.stage}
                  </span>
                  <span className="text-xs text-slate-400">{match.date}</span>
                </div>

                <div className="flex items-center gap-4 text-sm font-bold text-white">
                  <span className="text-right w-28 truncate">{match.teamOne.name}</span>
                  <span className="bg-slate-800 px-3 py-1 rounded-lg text-amber-400 font-mono text-base">
                    {match.scoreOne} - {match.scoreTwo}
                  </span>
                  <span className="text-left w-28 truncate">{match.teamTwo.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-4">Quick Management</h3>
            <p className="text-xs text-slate-400 mb-6">
              Update scores, change fixture statuses, and manage group standings dynamically.
            </p>

            <div className="space-y-3">
              <Link
                to="/admin/live"
                className="w-full flex items-center justify-between p-3.5 bg-slate-800 hover:bg-slate-750 text-white rounded-xl text-sm font-semibold transition border border-slate-700"
              >
                <span className="flex items-center gap-2.5">
                  <FaBroadcastTower className="text-red-400" /> Live & Replays
                  {liveBroadcastsCount > 0 && (
                    <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      {liveBroadcastsCount} LIVE
                    </span>
                  )}
                </span>
                <FaArrowRight className="text-xs text-slate-400" />
              </Link>

              <Link
                to="/admin/matches"
                className="w-full flex items-center justify-between p-3.5 bg-slate-800 hover:bg-slate-750 text-white rounded-xl text-sm font-semibold transition border border-slate-700"
              >
                <span className="flex items-center gap-2.5">
                  <FaEdit className="text-amber-400" /> Enter Match Scores
                </span>
                <FaArrowRight className="text-xs text-slate-400" />
              </Link>

              <Link
                to="/admin/teams"
                className="w-full flex items-center justify-between p-3.5 bg-slate-800 hover:bg-slate-750 text-white rounded-xl text-sm font-semibold transition border border-slate-700"
              >
                <span className="flex items-center gap-2.5">
                  <FaUsers className="text-blue-400" /> Manage Team Rosters
                </span>
                <FaArrowRight className="text-xs text-slate-400" />
              </Link>

              <Link
                to="/admin/standings"
                className="w-full flex items-center justify-between p-3.5 bg-slate-800 hover:bg-slate-750 text-white rounded-xl text-sm font-semibold transition border border-slate-700"
              >
                <span className="flex items-center gap-2.5">
                  <FaTrophy className="text-green-400" /> Live Standings Preview
                </span>
                <FaArrowRight className="text-xs text-slate-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
