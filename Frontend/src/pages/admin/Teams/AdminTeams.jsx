import React, { useState } from "react";
import { FaSearch, FaUsers, FaPlus, FaTrash, FaTimes, FaUserPlus, FaShieldAlt } from "react-icons/fa";
import { useTournament } from "../../../context/TournamentContext";

export const AdminTeams = () => {
  const { teams, playersList, addTeam, deleteTeam, addPlayer, deletePlayer } = useTournament();
  const [search, setSearch] = useState("");
  const [selectedTeamId, setSelectedTeamId] = useState(null);

  // Modal States
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [isPlayerModalOpen, setIsPlayerModalOpen] = useState(false);

  // New Team Form State
  const [newTeamName, setNewTeamName] = useState("");
  const [newShortName, setNewShortName] = useState("");
  const [newNickname, setNewNickname] = useState("");
  const [newCoach, setNewCoach] = useState("");
  const [newGround, setNewGround] = useState("");

  // New Player Form State
  const [newPlayerName, setNewPlayerName] = useState("");
  const [newJersey, setNewJersey] = useState(10);
  const [newPosition, setNewPosition] = useState("Forward");
  const [newPlayerTeamId, setNewPlayerTeamId] = useState(teams[0]?.id || 1);

  const filteredPlayers = playersList.filter((p) => {
    const matchesName = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesTeam = p.team?.name?.toLowerCase().includes(search.toLowerCase());
    const matchesPosition = p.position.toLowerCase().includes(search.toLowerCase());
    const matchesSelectedTeam = selectedTeamId ? p.teamId === selectedTeamId || p.team?.id === selectedTeamId : true;
    return (matchesName || matchesTeam || matchesPosition) && matchesSelectedTeam;
  });

  const handleCreateTeam = (e) => {
    e.preventDefault();
    if (!newTeamName) return;

    addTeam({
      name: newTeamName,
      shortName: newShortName || newTeamName.substring(0, 3).toUpperCase(),
      nickname: newNickname || "The Warriors",
      coach: newCoach || "Coach",
      homeGround: newGround || "Grounds",
    });

    setNewTeamName("");
    setNewShortName("");
    setNewNickname("");
    setNewCoach("");
    setNewGround("");
    setIsTeamModalOpen(false);
  };

  const handleCreatePlayer = (e) => {
    e.preventDefault();
    if (!newPlayerName) return;

    const selectedTeam = teams.find(t => t.id === parseInt(newPlayerTeamId));

    addPlayer({
      teamId: parseInt(newPlayerTeamId),
      name: newPlayerName,
      jersey: parseInt(newJersey),
      position: newPosition,
      team: selectedTeam ? {
        id: selectedTeam.id,
        name: selectedTeam.name,
        logo: selectedTeam.logo,
        coach: selectedTeam.coach,
        homeGround: selectedTeam.homeGround
      } : null
    });

    setNewPlayerName("");
    setNewJersey(10);
    setNewPosition("Forward");
    setIsPlayerModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h3 className="text-xl font-bold text-white">Teams & Roster Manager</h3>
          <p className="text-xs text-slate-400 mt-1">
            Create clubs, add players, and manage roster allocations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsTeamModalOpen(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg shadow-amber-500/10"
          >
            <FaPlus /> Add New Team
          </button>
          <button
            onClick={() => setIsPlayerModalOpen(true)}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition border border-slate-700"
          >
            <FaUserPlus /> Add New Player
          </button>
        </div>
      </div>

      {/* Team Cards Grid */}
      <div>
        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
          Registered Tournament Clubs ({teams.length})
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {teams.map((t) => {
            const isSelected = selectedTeamId === t.id;
            const clubSquadCount = playersList.filter(p => p.teamId === t.id || p.team?.id === t.id).length;

            return (
              <div
                key={t.id}
                className={`relative p-5 rounded-2xl border transition-all ${
                  isSelected
                    ? "bg-slate-900 border-amber-500 shadow-lg shadow-amber-500/10"
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div
                  onClick={() => setSelectedTeamId(isSelected ? null : t.id)}
                  className="cursor-pointer"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="h-10 w-10 bg-slate-800 rounded-xl flex items-center justify-center text-amber-400 font-black text-sm">
                      {t.shortName}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-white text-sm truncate">{t.name}</h4>
                      <p className="text-[11px] text-slate-400 truncate">{t.nickname}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span className="truncate">Coach: {t.coach}</span>
                    <span className="font-bold text-amber-400 shrink-0">{clubSquadCount} players</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm(`Delete ${t.name}?`)) deleteTeam(t.id);
                  }}
                  className="absolute top-4 right-4 text-slate-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-500/10 transition"
                  title="Delete Team"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Roster Search & Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">Player Roster Database</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {selectedTeamId ? `Showing roster for selected club` : `All registered tournament players (${filteredPlayers.length})`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedTeamId && (
              <button
                onClick={() => setSelectedTeamId(null)}
                className="text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl transition"
              >
                Clear Filter
              </button>
            )}

            <div className="relative">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
              <input
                type="text"
                placeholder="Search player or position..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 w-full sm:w-60"
              />
            </div>
          </div>
        </div>

        {/* Roster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center justify-between gap-4 hover:border-slate-700 transition group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 font-bold text-xs shrink-0">
                  #{player.jersey}
                </div>

                <div className="min-w-0">
                  <h4 className="font-bold text-white text-xs truncate">{player.name}</h4>
                  <p className="text-[11px] text-amber-400 font-medium">{player.position}</p>
                  <p className="text-[10px] text-slate-400 truncate">{player.team?.name}</p>
                </div>
              </div>

              <button
                onClick={() => {
                  if (window.confirm(`Delete ${player.name}?`)) deletePlayer(player.id);
                }}
                className="text-slate-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition opacity-80 group-hover:opacity-100"
                title="Delete Player"
              >
                <FaTrash className="text-xs" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Team Modal */}
      {isTeamModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-base font-bold text-white">Create New Club</h4>
              <button onClick={() => setIsTeamModalOpen(false)} className="text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleCreateTeam} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Club Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kwale Leopards"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Short Code</label>
                  <input
                    type="text"
                    placeholder="e.g. KWL"
                    value={newShortName}
                    onChange={(e) => setNewShortName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Mascot / Nickname</label>
                  <input
                    type="text"
                    placeholder="e.g. The Leopards"
                    value={newNickname}
                    onChange={(e) => setNewNickname(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Head Coach</label>
                  <input
                    type="text"
                    placeholder="e.g. Hassan Mwangi"
                    value={newCoach}
                    onChange={(e) => setNewCoach(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Home Ground</label>
                  <input
                    type="text"
                    placeholder="e.g. Kwale Stadium"
                    value={newGround}
                    onChange={(e) => setNewGround(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsTeamModalOpen(false)}
                  className="flex-1 bg-slate-800 text-slate-300 py-3 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 text-slate-950 py-3 rounded-xl font-bold hover:bg-amber-400"
                >
                  Create Team
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Player Modal */}
      {isPlayerModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-base font-bold text-white">Add New Player</h4>
              <button onClick={() => setIsPlayerModalOpen(false)} className="text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleCreatePlayer} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Player Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Salim Ali"
                  value={newPlayerName}
                  onChange={(e) => setNewPlayerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Club Assignment</label>
                <select
                  value={newPlayerTeamId}
                  onChange={(e) => setNewPlayerTeamId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                >
                  {teams.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Jersey Number</label>
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={newJersey}
                    onChange={(e) => setNewJersey(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Position</label>
                  <select
                    value={newPosition}
                    onChange={(e) => setNewPosition(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                  >
                    <option value="Forward">Forward</option>
                    <option value="Midfielder">Midfielder</option>
                    <option value="Defender">Defender</option>
                    <option value="Goalkeeper">Goalkeeper</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsPlayerModalOpen(false)}
                  className="flex-1 bg-slate-800 text-slate-300 py-3 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 text-slate-950 py-3 rounded-xl font-bold hover:bg-amber-400"
                >
                  Save Player
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTeams;
