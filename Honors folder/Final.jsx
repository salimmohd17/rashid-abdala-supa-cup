import { champions } from "../../Data/champions";

import {
  FinalHero,
  FinalScoreCard,
  FinalStats,
  FinalTimeline,
  FinalAwards,
  FinalGallery,
  FinalHighlights,
  FinalReferee,
} from "../../components/Final";

export default function Final() {
  const team = champions[0];

  return (
    <div className="bg-slate-50">

      <FinalHero team={team} />

      <div className="max-w-7xl mx-auto px-6 py-20 space-y-28">

        <FinalScoreCard team={team} />

        <FinalStats team={team} />

        <FinalTimeline team={team} />

        <FinalAwards team={team} />

        <FinalGallery team={team} />

        <FinalHighlights team={team} />

        <FinalReferee team={team} />

      </div>

    </div>
  );
}