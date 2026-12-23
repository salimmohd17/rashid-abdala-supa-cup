import React, { useState } from "react";
import { FaTrophy, FaStar, FaFutbol, FaShieldAlt, FaPlus, FaTrash, FaTimes } from "react-icons/fa";
import { useTournament } from "../../../context/TournamentContext";

export const AdminHonors = () => {
  const {
    championsList,
    bestPlayersList,
    goldenBootsList,
    bestGoalkeepersList,
    addChampion,
    deleteChampion,
    addBestPlayer,
    deleteBestPlayer,
    addGoldenBoot,
    deleteGoldenBoot,
    addBestGoalkeeper,
    deleteBestGoalkeeper
  } = useTournament();

  const [activeTab, setActiveTab] = useState("CHAMPIONS");
  const [isChampModalOpen, setIsChampModalOpen] = useState(false);
  const [isAwardModalOpen, setIsAwardModalOpen] = useState(false);

  // New Champion Form State
  const [year, setYear] = useState("2026");
  const [edition, setEdition] = useState("6th Edition");
  const [teamName, setTeamName] = useState("");
  const [nickname, setNickname] = useState("");
  const [opponent, setOpponent] = useState("");
  const [score, setScore] = useState("2 - 1");
  const [venue, setVenue] = useState("Ukunda Stadium");
  const [coach, setCoach] = useState("");
  const [mvp, setMvp] = useState("");

  // New Award Winner Form State
  const [awardYear, setAwardYear] = useState("2026");
  const [awardType, setAwardType] = useState("BEST_PLAYER");
  const [playerName, setPlayerName] = useState("");
  const [playerTeam, setPlayerTeam] = useState("");
  const [playerPosition, setPlayerPosition] = useState("Midfielder");
  const [goals, setGoals] = useState(6);
  const [assists, setAssists] = useState(4);
  const [cleanSheets, setCleanSheets] = useState(4);

  const handleCreateChampion = (e) => {
    e.preventDefault();
    if (!teamName) return;

    addChampion({
      year,
      edition,
      team: teamName,
      nickname: nickname || "The Champions",
      final: {
        opponent: opponent || "Runner Up FC",
        score: score || "2 - 1",
        venue: venue || "Ukunda Stadium",
        date: `25 Jul ${year}`,
        kickoff: "3:00 PM",
        playerOfTheMatch: mvp || "Player of Match"
      },
      coach: coach || "Head Coach",
      topScorer: { name: mvp || "Striker", goals: 6 }
    });

    setTeamName("");
    setNickname("");
    setOpponent("");
    setCoach("");
    setMvp("");
    setIsChampModalOpen(false);
  };

  const handleCreateAward = (e) => {
    e.preventDefault();
    if (!playerName) return;

    const payload = {
      year: awardYear,
      name: playerName,
      team: playerTeam || "Tournament FC",
      position: playerPosition
    };

    if (awardType === "BEST_PLAYER") {
      addBestPlayer({ ...payload, goals: parseInt(goals), assists: parseInt(assists) });
    } else if (awardType === "GOLDEN_BOOT") {
      addGoldenBoot({ ...payload, goals: parseInt(goals) });
    } else if (awardType === "GOLDEN_GLOVE") {
      addBestGoalkeeper({ ...payload, cleanSheets: parseInt(cleanSheets) });
    }

    setPlayerName("");
    setPlayerTeam("");
    setIsAwardModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h3 className="text-xl font-bold text-white">Honors & Hall of Fame Manager</h3>
          <p className="text-xs text-slate-400 mt-1">
            Archive tournament champions and annual individual award winners.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {activeTab === "CHAMPIONS" ? (
            <button
              onClick={() => setIsChampModalOpen(true)}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-amber-500/10"
            >
              <FaPlus /> Archive Season Champion
            </button>
          ) : (
            <button
              onClick={() => setIsAwardModalOpen(true)}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-amber-500/10"
            >
              <FaPlus /> Add Award Winner
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 self-start">
        <button
          onClick={() => setActiveTab("CHAMPIONS")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === "CHAMPIONS" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
          }`}
        >
          <FaTrophy /> Past Champions ({championsList.length})
        </button>

        <button
          onClick={() => setActiveTab("BEST_PLAYERS")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === "BEST_PLAYERS" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
          }`}
        >
          <FaStar /> Best Players / MVP ({bestPlayersList.length})
        </button>

        <button
          onClick={() => setActiveTab("GOLDEN_BOOTS")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === "GOLDEN_BOOTS" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
          }`}
        >
          <FaFutbol /> Golden Boots ({goldenBootsList.length})
        </button>

        <button
          onClick={() => setActiveTab("GOLDEN_GLOVES")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === "GOLDEN_GLOVES" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
          }`}
        >
          <FaShieldAlt /> Golden Gloves ({bestGoalkeepersList.length})
        </button>
      </div>

      {/* Content Area */}
      {activeTab === "CHAMPIONS" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {championsList.map((champ) => (
            <div
              key={champ.id}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 relative group hover:border-slate-700 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-xl">
                  {champ.year} Champion
                </span>
                <span className="text-xs text-slate-400 font-semibold">{champ.edition}</span>
              </div>

              <div>
                <h4 className="text-xl font-extrabold text-white">{champ.team}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{champ.nickname}</p>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Final Result</span>
                  <span className="font-bold text-amber-400 font-mono">
                    {champ.team} {champ.final?.score} {champ.final?.opponent}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Venue</span>
                  <span className="text-white">{champ.final?.venue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Player of Final</span>
                  <span className="text-white font-semibold">{champ.final?.playerOfTheMatch}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <span className="text-xs text-slate-400">Coach: {champ.coach}</span>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete ${champ.year} Champion (${champ.team})?`)) deleteChampion(champ.id);
                  }}
                  className="text-slate-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition"
                  title="Delete Champion Record"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Best Players Grid */}
      {activeTab === "BEST_PLAYERS" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestPlayersList.map((player) => (
            <div key={player.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 relative">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold bg-amber-500/10 text-amber-400 px-3 py-1 rounded-xl">
                  {player.year} MVP
                </span>
                <button
                  onClick={() => { if (window.confirm(`Delete ${player.name}?`)) deleteBestPlayer(player.id); }}
                  className="text-slate-500 hover:text-red-400 p-1.5"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white">{player.name}</h4>
                <p className="text-xs text-amber-400 font-medium">{player.position} • {player.team}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl flex justify-around text-center text-xs">
                <div>
                  <p className="text-slate-400 text-[10px]">Goals</p>
                  <p className="font-bold text-white font-mono">{player.goals || 6}</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px]">Assists</p>
                  <p className="font-bold text-white font-mono">{player.assists || 4}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Golden Boots Grid */}
      {activeTab === "GOLDEN_BOOTS" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goldenBootsList.map((player) => (
            <div key={player.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 relative">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold bg-green-500/10 text-green-400 px-3 py-1 rounded-xl">
                  {player.year} Golden Boot
                </span>
                <button
                  onClick={() => { if (window.confirm(`Delete ${player.name}?`)) deleteGoldenBoot(player.id); }}
                  className="text-slate-500 hover:text-red-400 p-1.5"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white">{player.name}</h4>
                <p className="text-xs text-amber-400 font-medium">{player.team}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl text-center text-xs">
                <p className="text-slate-400 text-[10px]">Total Tournament Goals</p>
                <p className="font-extrabold text-amber-400 text-lg font-mono">{player.goals || 8}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Golden Gloves Grid */}
      {activeTab === "GOLDEN_GLOVES" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestGoalkeepersList.map((player) => (
            <div key={player.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 relative">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold bg-purple-500/10 text-purple-400 px-3 py-1 rounded-xl">
                  {player.year} Golden Glove
                </span>
                <button
                  onClick={() => { if (window.confirm(`Delete ${player.name}?`)) deleteBestGoalkeeper(player.id); }}
                  className="text-slate-500 hover:text-red-400 p-1.5"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white">{player.name}</h4>
                <p className="text-xs text-amber-400 font-medium">{player.team}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl text-center text-xs">
                <p className="text-slate-400 text-[10px]">Clean Sheets</p>
                <p className="font-extrabold text-purple-400 text-lg font-mono">{player.cleanSheets || 4}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Archive Champion Modal */}
      {isChampModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-base font-bold text-white">Archive Season Champion</h4>
              <button onClick={() => setIsChampModalOpen(false)} className="text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleCreateChampion} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Year</label>
                  <input
                    type="text"
                    required
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Edition</label>
                  <input
                    type="text"
                    placeholder="e.g. 6th Edition"
                    value={edition}
                    onChange={(e) => setEdition(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Champion Team Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ukunda FC"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Final Opponent</label>
                  <input
                    type="text"
                    placeholder="e.g. Diani United"
                    value={opponent}
                    onChange={(e) => setOpponent(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Final Score</label>
                  <input
                    type="text"
                    placeholder="e.g. 2 - 1"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Head Coach</label>
                  <input
                    type="text"
                    placeholder="Coach Name"
                    value={coach}
                    onChange={(e) => setCoach(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Final MVP</label>
                  <input
                    type="text"
                    placeholder="Player Name"
                    value={mvp}
                    onChange={(e) => setMvp(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsChampModalOpen(false)}
                  className="flex-1 bg-slate-800 text-slate-300 py-3 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 text-slate-950 py-3 rounded-xl font-bold hover:bg-amber-400"
                >
                  Archive Champion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Award Winner Modal */}
      {isAwardModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-base font-bold text-white">Add Award Winner</h4>
              <button onClick={() => setIsAwardModalOpen(false)} className="text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleCreateAward} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Award Type</label>
                  <select
                    value={awardType}
                    onChange={(e) => setAwardType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  >
                    <option value="BEST_PLAYER">Best Player (MVP)</option>
                    <option value="GOLDEN_BOOT">Golden Boot</option>
                    <option value="GOLDEN_GLOVE">Golden Glove</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Season Year</label>
                  <input
                    type="text"
                    required
                    value={awardYear}
                    onChange={(e) => setAwardYear(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Player Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hassan Mwangi"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Club Name</label>
                <input
                  type="text"
                  placeholder="e.g. Mnarani FC"
                  value={playerTeam}
                  onChange={(e) => setPlayerTeam(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              {awardType === "BEST_PLAYER" && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Goals</label>
                    <input
                      type="number"
                      value={goals}
                      onChange={(e) => setGoals(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Assists</label>
                    <input
                      type="number"
                      value={assists}
                      onChange={(e) => setAssists(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                    />
                  </div>
                </div>
              )}

              {awardType === "GOLDEN_BOOT" && (
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Total Goals</label>
                  <input
                    type="number"
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              )}

              {awardType === "GOLDEN_GLOVE" && (
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Clean Sheets</label>
                  <input
                    type="number"
                    value={cleanSheets}
                    onChange={(e) => setCleanSheets(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              )}

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAwardModalOpen(false)}
                  className="flex-1 bg-slate-800 text-slate-300 py-3 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 text-slate-950 py-3 rounded-xl font-bold hover:bg-amber-400"
                >
                  Save Award
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminHonors;
