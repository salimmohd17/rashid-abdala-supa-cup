import { teamsData } from "./teamsData";
import { players } from "./players";

export const teams = teamsData.map(team => {
  const teamPlayers = players.filter(p => p.teamId === team.id || (p.team && p.team.id === team.id));
  return {
    ...team,
    squadSize: teamPlayers.length,
    squad: teamPlayers.map(p => ({
      id: p.id,
      name: p.name,
      position: p.position,
      number: p.jersey,
      photo: p.photo,
    })),
  };
});