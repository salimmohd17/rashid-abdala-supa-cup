import { useParams } from "react-router-dom";
import { champions } from "../Data/champions";

import {
  FinalHero,
  FinalHighlights,
  FinalMatchInfo,
  FinalStatistics,
  FinalTimeline,
  FinalLineups,
  FinalGallery,
  FinalReferee,
  FinalAwards,
} from "../final";

export default function ChampionProfile() {
  const { id } = useParams();

  const team = champions.find(
    (club) => club.id === Number(id)
  );

  if (!team) {
    return <h2>Champion not found.</h2>;
  }

  return (
    <main className="bg-slate-50">

      <FinalHero team={team} />

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">

        <FinalHighlights team={team} />

        <FinalMatchInfo team={team} />

        <FinalStatistics team={team} />

        <FinalTimeline team={team} />

        <FinalLineups team={team} />

        <FinalGallery team={team} />

        <FinalReferee team={team} />

        <FinalAwards team={team} />

      </div>

    </main>
  );
}