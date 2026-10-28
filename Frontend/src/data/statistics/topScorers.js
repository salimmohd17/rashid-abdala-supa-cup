import { results } from "../matches/results";
import { players } from "../matches/players";

const playerGoals = {};
const playerAppearances = {};

players.forEach(p => {
  playerGoals[p.id] = 0;
  playerAppearances[p.id] = 0;
});

results.forEach(match => {
  if (match.status === "Finished") {
    if (match.lineups) {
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
    if (match.goals) {
      match.goals.forEach(g => {
        if (playerGoals[g.scorerId] !== undefined) {
          playerGoals[g.scorerId]++;
        }
      });
    }
  }
});

export const topScorers = players
  .map(p => ({
    id: p.id,
    player: p.name,
    photo: p.photo,
    position: p.position,
    team: p.team.name,
    logo: p.team.logo,
    matches: playerAppearances[p.id] || 0,
    goals: playerGoals[p.id] || 0
  }))
  .filter(p => p.goals > 0)
  .sort((a, b) => b.goals - a.goals || a.matches - b.matches || a.player.localeCompare(b.player))
  .slice(0, 10);