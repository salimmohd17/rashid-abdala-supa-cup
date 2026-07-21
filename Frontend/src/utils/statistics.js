export const sortStatistics = (players, statKey) => {
  return [...players].sort(
    (playerA, playerB) => playerB[statKey] - playerA[statKey]
  );
};

export const calculateTournamentSummary = (results = []) => {
  // Only finished matches count
  const finishedMatches = results.filter(
    (match) => match.status === "Finished"
  );

  // Matches played
  const matchesPlayed = finishedMatches.length;

  // Total goals
  const totalGoals = finishedMatches.reduce(
    (total, match) => total + match.scoreOne + match.scoreTwo,
    0
  );

  // Average goals per match
  const goalsPerMatch =
    matchesPlayed > 0
      ? (totalGoals / matchesPlayed).toFixed(2)
      : 0;

  // Yellow cards
  const yellowCards = finishedMatches.reduce(
    (total, match) => total + (match.yellowCards || 0),
    0
  );

  // Red cards
  const redCards = finishedMatches.reduce(
    (total, match) => total + (match.redCards || 0),
    0
  );

  // Attendance
  const attendance = finishedMatches.reduce(
    (total, match) => total + (match.attendance || 0),
    0
  );

  return {
    matchesPlayed,
    totalGoals,
    goalsPerMatch,
    yellowCards,
    redCards,
    attendance,
  };
};