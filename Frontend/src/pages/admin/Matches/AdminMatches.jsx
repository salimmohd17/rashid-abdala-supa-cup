import React, { useState } from "react";
import { FaEdit, FaPlus, FaTimes, FaFutbol, FaTrash, FaCalendarPlus } from "react-icons/fa";
import { useTournament } from "../../../context/TournamentContext";

export const AdminMatches = () => {
  const { matches, updateMatchResult, addMatch, deleteMatch, teams, playersList } = useTournament();
  const [filter, setFilter] = useState("ALL");
  
  // Edit Match Modal State
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [scoreOne, setScoreOne] = useState(0);
  const [scoreTwo, setScoreTwo] = useState(0);
  const [status, setStatus] = useState("Finished");
  const [streamUrl, setStreamUrl] = useState("");
  const [replayUrl, setReplayUrl] = useState("");
  const [goals, setGoals] = useState([]);
  
  // New goal entry state
  const [newScorerId, setNewScorerId] = useState("");
  const [newAssistId, setNewAssistId] = useState("");
  const [newMinute, setNewMinute] = useState(15);

  // New Fixture Modal State
  const [isFixtureModalOpen, setIsFixtureModalOpen] = useState(false);
  const [newStage, setNewStage] = useState("Group A • Matchday 3");
  const [newTeamOneId, setNewTeamOneId] = useState(teams[0]?.id || 1);
  const [newTeamTwoId, setNewTeamTwoId] = useState(teams[1]?.id || 2);
  const [newDate, setNewDate] = useState("2026-07-25");
  const [newTime, setNewTime] = useState("3:00 PM");
  const [newVenue, setNewVenue] = useState("Ukunda Grounds");

  const filteredMatches = matches.filter((m) => {
    if (filter === "LIVE") return m.status === "Live";
    if (filter === "UPCOMING") return m.status === "Upcoming" || m.status === "Scheduled";
    if (filter === "FINISHED") return m.status === "Finished";
    return true;
  });

  const handleOpenEdit = (match) => {
    setSelectedMatch(match);
    setScoreOne(match.scoreOne ?? 0);
    setScoreTwo(match.scoreTwo ?? 0);
    setStatus(match.status || "Finished");
    setStreamUrl(match.streamUrl || "");
    setReplayUrl(match.replayUrl || "");
    setGoals(match.goals ? [...match.goals] : []);
  };

  const handleAddGoal = () => {
    if (!newScorerId) return;
    const goalObj = {
      scorerId: parseInt(newScorerId),
      assistId: newAssistId ? parseInt(newAssistId) : null,
      minute: parseInt(newMinute),
    };
    setGoals(prev => [...prev, goalObj]);
    setNewScorerId("");
    setNewAssistId("");
  };

  const handleRemoveGoal = (index) => {
    setGoals(prev => prev.filter((_, i) => i !== index));
  };

  const handleSaveMatch = (e) => {
    e.preventDefault();
    if (!selectedMatch) return;

    updateMatchResult(selectedMatch.id, {
      scoreOne: parseInt(scoreOne),
      scoreTwo: parseInt(scoreTwo),
      status: status,
      streamUrl: streamUrl.trim(),
      replayUrl: replayUrl.trim(),
      goals: goals
    });

    setSelectedMatch(null);
  };

  const handleScheduleFixture = (e) => {
    e.preventDefault();

    const t1 = teams.find(t => t.id === parseInt(newTeamOneId)) || teams[0];
    const t2 = teams.find(t => t.id === parseInt(newTeamTwoId)) || teams[1];

    addMatch({
      stage: newStage,
      teamOne: { name: t1.name, logo: t1.logo },
      teamTwo: { name: t2.name, logo: t2.logo },
      date: newDate,
      time: newTime,
      datetime: `${newDate}T15:00:00`,
      venue: newVenue,
      status: "Upcoming",
      preview: `${t1.name} plays ${t2.name} in an important ${newStage} fixture.`
    });

    setIsFixtureModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h3 className="text-xl font-bold text-white">Match & Fixture Management</h3>
          <p className="text-xs text-slate-400 mt-1">
            Schedule upcoming matches, update fixture outcomes, and input scores.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <button
            onClick={() => setIsFixtureModalOpen(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-amber-500/10"
          >
            <FaCalendarPlus /> Schedule Fixture
          </button>

          {/* Filter Pills */}
          <div className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            {["ALL", "LIVE", "UPCOMING", "FINISHED"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                  filter === f
                    ? "bg-amber-500 text-slate-950 shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Matches List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredMatches.map((match) => {
          const isFinished = match.status === "Finished";

          return (
            <div
              key={match.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 transition"
            >
              {/* Left Stage info */}
              <div className="flex items-center gap-4 min-w-[200px]">
                <span
                  className={`text-xs font-bold px-3 py-1.5 rounded-xl ${
                    isFinished
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : match.status === "Live"
                      ? "bg-red-500/10 text-red-400 border border-red-500/20"
                      : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  }`}
                >
                  {match.status || "Upcoming"}
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">{match.stage}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{match.date} • {match.venue}</p>
                </div>
              </div>

              {/* Match Teams & Score Display */}
              <div className="flex items-center justify-center gap-6 flex-1 text-center">
                <div className="flex-1 text-right">
                  <p className="font-bold text-white text-base">{match.teamOne.name}</p>
                </div>

                <div className="bg-slate-950 border border-slate-800 px-5 py-2 rounded-xl text-center min-w-[100px]">
                  {isFinished ? (
                    <span className="text-xl font-black text-amber-400 font-mono">
                      {match.scoreOne} - {match.scoreTwo}
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">VS</span>
                  )}
                </div>

                <div className="flex-1 text-left">
                  <p className="font-bold text-white text-base">{match.teamTwo.name}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(match)}
                  className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-amber-400 hover:text-amber-300 border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-bold transition"
                >
                  <FaEdit /> {isFinished ? "Edit Score" : "Finalize Score"}
                </button>
                <button
                  onClick={() => {
                    if (window.confirm("Delete this match?")) deleteMatch(match.id);
                  }}
                  className="p-2.5 text-slate-400 hover:text-red-400 bg-slate-800 hover:bg-red-500/10 rounded-xl transition border border-slate-700"
                  title="Delete Match"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Schedule Fixture Modal */}
      {isFixtureModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-base font-bold text-white">Schedule New Fixture</h4>
              <button onClick={() => setIsFixtureModalOpen(false)} className="text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleScheduleFixture} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Stage / Matchday</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Group A • Matchday 3"
                  value={newStage}
                  onChange={(e) => setNewStage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Home Team</label>
                  <select
                    value={newTeamOneId}
                    onChange={(e) => setNewTeamOneId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  >
                    {teams.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Away Team</label>
                  <select
                    value={newTeamTwoId}
                    onChange={(e) => setNewTeamTwoId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  >
                    {teams.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Time</label>
                  <input
                    type="text"
                    placeholder="e.g. 3:00 PM"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Venue</label>
                <input
                  type="text"
                  placeholder="e.g. Ukunda Grounds"
                  value={newVenue}
                  onChange={(e) => setNewVenue(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsFixtureModalOpen(false)}
                  className="flex-1 bg-slate-800 text-slate-300 py-3 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 text-slate-950 py-3 rounded-xl font-bold hover:bg-amber-400"
                >
                  Save Fixture
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Match Modal */}
      {selectedMatch && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h4 className="text-lg font-bold text-white">Update Match Result</h4>
                <p className="text-xs text-slate-400 mt-0.5">{selectedMatch.stage} ({selectedMatch.date})</p>
              </div>
              <button
                onClick={() => setSelectedMatch(null)}
                className="text-slate-400 hover:text-white text-lg p-2 rounded-xl bg-slate-800"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveMatch} className="space-y-6">
              {/* Status Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Match Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="Finished">Finished</option>
                  <option value="Live">Live</option>
                  <option value="Upcoming">Upcoming</option>
                </select>
              </div>

              {/* Stream & Replay Links */}
              <div className="space-y-3 bg-slate-950 border border-slate-800 p-4 rounded-2xl">
                <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Live Stream & Replay (YouTube / Facebook)
                </p>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Live Stream URL
                  </label>
                  <input
                    type="url"
                    value={streamUrl}
                    onChange={(e) => setStreamUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=... or Facebook Live URL"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Saved Replay URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={replayUrl}
                    onChange={(e) => setReplayUrl(e.target.value)}
                    placeholder="Leave blank to reuse stream link after match"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Score Inputs */}
              <div className="grid grid-cols-2 gap-6 bg-slate-950 border border-slate-800 p-4 rounded-2xl items-center">
                <div className="text-center">
                  <label className="block text-xs font-bold text-amber-400 mb-2 truncate">
                    {selectedMatch.teamOne.name}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={scoreOne}
                    onChange={(e) => setScoreOne(e.target.value)}
                    className="w-20 mx-auto text-center bg-slate-900 border border-slate-700 rounded-xl py-3 text-2xl font-black text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="text-center">
                  <label className="block text-xs font-bold text-amber-400 mb-2 truncate">
                    {selectedMatch.teamTwo.name}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={scoreTwo}
                    onChange={(e) => setScoreTwo(e.target.value)}
                    className="w-20 mx-auto text-center bg-slate-900 border border-slate-700 rounded-xl py-3 text-2xl font-black text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>

              {/* Goal Events Manager */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Goal Scorers & Events
                </label>

                {goals.length > 0 ? (
                  <div className="space-y-2">
                    {goals.map((g, idx) => {
                      const scorer = playersList.find((p) => p.id === g.scorerId);
                      const assist = playersList.find((p) => p.id === g.assistId);

                      return (
                        <div
                          key={idx}
                          className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <FaFutbol className="text-amber-400" />
                            <span className="font-bold text-white">{scorer?.name || "Player"}</span>
                            <span className="text-slate-400">({g.minute}')</span>
                            {assist && (
                              <span className="text-slate-400 text-[11px]">
                                • Assist: {assist.name}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveGoal(idx)}
                            className="text-red-400 hover:text-red-300 p-1"
                          >
                            <FaTimes />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No goal events registered yet.</p>
                )}

                {/* Add Goal Entry Bar */}
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-3">
                  <p className="text-xs font-bold text-amber-400">Add Goal Scorer</p>
                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={newScorerId}
                      onChange={(e) => setNewScorerId(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                    >
                      <option value="">Select Scorer...</option>
                      {playersList.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.team?.name})
                        </option>
                      ))}
                    </select>

                    <select
                      value={newAssistId}
                      onChange={(e) => setNewAssistId(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                    >
                      <option value="">Optional Assist...</option>
                      {playersList.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.team?.name})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      placeholder="Minute (e.g. 25)"
                      value={newMinute}
                      onChange={(e) => setNewMinute(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddGoal}
                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs shrink-0 flex items-center gap-1.5"
                    >
                      <FaPlus /> Add Goal
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedMatch(null)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-3 rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-xl text-xs shadow-lg shadow-amber-500/10"
                >
                  Save & Update Standings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMatches;
