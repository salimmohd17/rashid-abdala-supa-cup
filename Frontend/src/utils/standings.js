export const sortStandings = (teams) => {
  return [...teams].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    return a.team.localeCompare(b.team);
  });
};

export const getStandingRowColor = (status) => {
  if (status === "qualified") return "bg-green-50";
  if (status === "eliminated") return "bg-red-50";
  return "bg-white";
};

export const getStandingIndicatorColor = (status) => {
  if (status === "qualified") return "bg-green-500";
  if (status === "eliminated") return "bg-red-500";
  return "bg-slate-300";
};

export const getStandingStatus = (
  index,
  totalTeams
) => {
  if (index < 2) {
    return "qualified";
  }

  if (index === totalTeams - 1) {
    return "eliminated";
  }

  return "normal";
};