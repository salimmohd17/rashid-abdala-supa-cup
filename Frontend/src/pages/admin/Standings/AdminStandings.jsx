import React from "react";
import { FaTable, FaTrophy, FaInfoCircle } from "react-icons/fa";
import { standings } from "../../../data/matches/standings";

export const AdminStandings = () => {
  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
        <div className="h-10 w-10 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center text-xl shrink-0 mt-0.5">
          <FaInfoCircle />
        </div>
        <div>
          <h3 className="text-base font-bold text-white">Automated Standings Calculation</h3>
          <p className="text-xs text-slate-400 mt-1">
            Group standings tables are computed dynamically from completed match scores. Updating match results in the Match Manager will automatically recalculate rankings, goal differences, and points in real-time.
          </p>
        </div>
      </div>

      {/* Standings Groups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {standings.map((groupData) => (
          <div key={groupData.group} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <FaTrophy className="text-amber-400" /> {groupData.group}
              </h4>
              <span className="text-xs font-semibold text-slate-400">4 Teams</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                    <th className="py-3 px-2">#</th>
                    <th className="py-3 px-2">Club</th>
                    <th className="py-3 px-2 text-center">P</th>
                    <th className="py-3 px-2 text-center">W</th>
                    <th className="py-3 px-2 text-center">D</th>
                    <th className="py-3 px-2 text-center">L</th>
                    <th className="py-3 px-2 text-center">GD</th>
                    <th className="py-3 px-2 text-center font-bold text-amber-400">PTS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-medium">
                  {groupData.teams.map((t, idx) => (
                    <tr key={t.id} className="hover:bg-slate-800/40 transition">
                      <td className="py-3 px-2 font-bold text-slate-400">{idx + 1}</td>
                      <td className="py-3 px-2 font-bold text-white">{t.team}</td>
                      <td className="py-3 px-2 text-center text-slate-300">{t.played}</td>
                      <td className="py-3 px-2 text-center text-green-400">{t.wins}</td>
                      <td className="py-3 px-2 text-center text-slate-400">{t.draws}</td>
                      <td className="py-3 px-2 text-center text-red-400">{t.losses}</td>
                      <td className="py-3 px-2 text-center text-slate-300 font-mono">
                        {t.goalDifference > 0 ? `+${t.goalDifference}` : t.goalDifference}
                      </td>
                      <td className="py-3 px-2 text-center font-black text-amber-400 font-mono text-sm">
                        {t.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminStandings;
