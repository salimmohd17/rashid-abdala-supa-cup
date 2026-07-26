import { useParams } from "react-router-dom";

import { champions } from "../../data/honor";

import {
  FinalHero,
  FinalScoreCard,
  FinalMatchInfo,
  FinalStatistics,
  FinalTimeline,
  FinalLineups,
  FinalAwards,
  FinalGallery,
  FinalHighlights,
  FinalReferee,
} from "./sections";
import { BackButton } from "../honor/profileParts/BackButton";

export const FinalPage = () => {
  const { id } = useParams();

  const team = champions.find(
    (item) => item.id === Number(id)
  );

  if (!team) {
    return (
      <div
        className="
          flex
          min-h-screen
          items-center
          justify-center
          text-3xl
          font-black
        "
      >
        Final Not Found
      </div>
    );
  }

  return (
    <main className="bg-slate-50">
      

      <FinalHero
        team={team}
      />
      <div className="mx-auto max-w-7xl px-6 pt-8">
    <BackButton />
  </div>

      <div
        className="
          mx-auto
          flex
          max-w-7xl
          flex-col
          gap-20
          px-6
          py-20
        "
      >

        <FinalScoreCard
          team={team}
        />

        <FinalMatchInfo
          team={team}
        />

        <FinalStatistics
          team={team}
        />

        <FinalTimeline
          team={team}
        />

        <FinalLineups
          team={team}
        />

        <FinalAwards
          team={team}
        />

        <FinalGallery
          team={team}
        />

        <FinalHighlights
          team={team}
        />

        <FinalReferee
          team={team}
        />

      </div>

    </main>
  );
};