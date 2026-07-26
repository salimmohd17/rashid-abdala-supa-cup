import {
  HonorsHero,
  Champions,
  BestPlayer,
  GoldenBoots,
  BestGoalkeeper,
  TeamOfTournament,
  FairPlay,
  HallOfFame,
} from "./sections";

import { AnimatedSection } from "../Shared";

export function Honors() {
  return (
    <main className="bg-gradient-to-b from-slate-50 via-white to-slate-100">

      <HonorsHero />

      <div
        className="
          mx-auto
          max-w-7xl
          space-y-24
          px-6
          py-24
        "
      >

        <AnimatedSection>
          <Champions />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <BestPlayer />
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <GoldenBoots />
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <BestGoalkeeper />
        </AnimatedSection>

        <AnimatedSection delay={0.4}>
          <TeamOfTournament />
        </AnimatedSection>

        <AnimatedSection delay={0.5}>
          <FairPlay />
        </AnimatedSection>

        <AnimatedSection delay={0.6}>
          <HallOfFame />
        </AnimatedSection>

      </div>

    </main>
  );
}