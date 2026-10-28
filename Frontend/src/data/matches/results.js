import { matchesData } from "./matchesData";

export const results = matchesData.filter(
  match => match.status === "Finished"
);