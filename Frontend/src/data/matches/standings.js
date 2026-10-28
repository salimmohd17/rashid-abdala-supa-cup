import { matchesData } from "./matchesData";
import { teamsData } from "./teamsData";

const groupsConfig = [
  { group: "Group A", teamIds: [1, 5, 3, 2] },
  { group: "Group B", teamIds: [4, 6, 7, 8] },
];

export const standings = groupsConfig.map(groupDef => {
  const groupTeams = groupDef.teamIds.map(teamId => {
    const teamInfo = teamsData.find(t => t.id === teamId);
    
    // Find all finished matches involving this team
    const teamMatches = matchesData.filter(m => 
      m.status === "Finished" && 
      (m.teamOne.name === teamInfo.name || m.teamTwo.name === teamInfo.name)
    );

    let played = 0;
    let wins = 0;
    let draws = 0;
    let losses = 0;
    let goalsFor = 0;
    let goalsAgainst = 0;
    const form = [];

    teamMatches.forEach(m => {
      played++;
      const isTeamOne = m.teamOne.name === teamInfo.name;
      const gf = isTeamOne ? m.scoreOne : m.scoreTwo;
      const ga = isTeamOne ? m.scoreTwo : m.scoreOne;

      goalsFor += gf;
      goalsAgainst += ga;

      if (gf > ga) {
        wins++;
        form.push("W");
      } else if (gf < ga) {
        losses++;
        form.push("L");
      } else {
        draws++;
        form.push("D");
      }
    });

    return {
      id: teamId,
      team: teamInfo.name,
      logo: teamInfo.logo,
      played,
      wins,
      draws,
      losses,
      goalsFor,
      goalsAgainst,
      goalDifference: goalsFor - goalsAgainst,
      points: wins * 3 + draws,
      form: form.length > 0 ? form.slice(-5).reverse() : ["-"],
    };
  });

  // Sort teams by points desc, goalDifference desc, goalsFor desc, team name asc
  groupTeams.sort((a, b) => 
    b.points - a.points || 
    b.goalDifference - a.goalDifference || 
    b.goalsFor - a.goalsFor || 
    a.team.localeCompare(b.team)
  );

  return {
    group: groupDef.group,
    teams: groupTeams,
  };
});