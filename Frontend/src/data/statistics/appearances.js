import { results } from "../matches/results";
import { players } from "../matches/players";

const playerAppearances = {};

players.forEach(p => {
  playerAppearances[p.id] = 0;
});

results.forEach(match => {
  if (match.status === "Finished" && match.lineups) {
    const allPlayersInMatch = [
      ...(match.lineups.teamOne || []),
      ...(match.lineups.teamTwo || [])
    ];
    allPlayersInMatch.forEach(id => {
      if (playerAppearances[id] !== undefined) {
        playerAppearances[id]++;
      }
    });
  }
});

export const appearances = players
  .map(p => ({
    id: p.id,
    player: p.name,
    photo: p.photo,
    position: p.position,
    team: p.team.name,
    logo: p.team.logo,
    matches: playerAppearances[p.id] || 0
  }))
  .sort((a, b) => b.matches - a.matches || a.player.localeCompare(b.player))
  .slice(0, 10);