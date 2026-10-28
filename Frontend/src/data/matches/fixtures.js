import { matchesData } from "./matchesData";

export const fixtures = matchesData.filter(
  match => match.status === "Upcoming" || match.status === "Scheduled"
);