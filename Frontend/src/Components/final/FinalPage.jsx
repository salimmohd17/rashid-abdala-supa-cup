import { useParams } from "react-router-dom";

import { champions as staticChampions } from "../../data/honor";
import { useTournament } from "../../context/TournamentContext";

import {
  AnimatedSection,
} from "../Shared";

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
  const { championsList } = useTournament();

  const activeChampions = championsList || staticChampions;

  const team = activeChampions.find(
    (item) => String(item.id) === String(id)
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

      <AnimatedSection>
        <div
          className="
            mx-auto
            max-w-7xl
            px-6
            pt-8
          "
        >
          <BackButton />
        </div>
      </AnimatedSection>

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
        <AnimatedSection delay={0.10}>
          <FinalScoreCard
            team={team}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <FinalMatchInfo
            team={team}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.20}>
          <FinalStatistics
            team={team}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.25}>
          <FinalTimeline
            team={team}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.30}>
          <FinalLineups
            team={team}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.35}>
          <FinalAwards
            team={team}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.40}>
          <FinalGallery
            team={team}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.45}>
          <FinalHighlights
            team={team}
          />
        </AnimatedSection>

        <AnimatedSection delay={0.50}>
          <FinalReferee
            team={team}
          />
        </AnimatedSection>
      </div>
    </main>
  );
};