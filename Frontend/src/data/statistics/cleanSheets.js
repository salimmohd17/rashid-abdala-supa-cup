import { results } from "../matches/results";
import { players } from "../matches/players";

const keeperCleanSheets = {};
const keeperAppearances = {};

const goalkeepers = players.filter(p => p.position === "Goalkeeper");

goalkeepers.forEach(k => {
  keeperCleanSheets[k.id] = 0;
  keeperAppearances[k.id] = 0;
});

results.forEach(match => {
  if (match.status === "Finished" && match.lineups) {
    const teamOneKeepers = match.lineups.teamOne.filter(id => {
      const p = players.find(player => player.id === id);
      return p && p.position === "Goalkeeper";
    });
    const teamTwoKeepers = match.lineups.teamTwo.filter(id => {
      const p = players.find(player => player.id === id);
      return p && p.position === "Goalkeeper";
    });

    teamOneKeepers.forEach(id => {
      if (keeperAppearances[id] !== undefined) keeperAppearances[id]++;
      if (match.scoreTwo === 0) {
        if (keeperCleanSheets[id] !== undefined) keeperCleanSheets[id]++;
      }
    });

    teamTwoKeepers.forEach(id => {
      if (keeperAppearances[id] !== undefined) keeperAppearances[id]++;
      if (match.scoreOne === 0) {
        if (keeperCleanSheets[id] !== undefined) keeperCleanSheets[id]++;
      }
    });
  }
});

export const cleanSheets = goalkeepers
  .map(k => ({
    id: k.id,
    player: k.name,
    photo: k.photo,
    position: k.position,
    team: k.team.name,
    logo: k.team.logo,
    matches: keeperAppearances[k.id] || 0,
    cleanSheets: keeperCleanSheets[k.id] || 0
  }))
  .filter(k => k.cleanSheets > 0)
  .sort((a, b) => b.cleanSheets - a.cleanSheets || a.matches - b.matches || a.player.localeCompare(b.player))
  .slice(0, 10);