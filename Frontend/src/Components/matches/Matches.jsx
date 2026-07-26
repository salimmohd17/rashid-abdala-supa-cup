import { Outlet } from "react-router-dom";

import { MatchesHero } from "./MatchesHero";
import { MatchesTabs } from "./MatchesTabs";

import {AnimatedSection} from "../Shared/AnimatedSection";

export const Matches = () => {
  return (
    <main className="min-h-screen bg-slate-50">

      <AnimatedSection>

        <MatchesHero />

      </AnimatedSection>

      <AnimatedSection delay={0.1}>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <MatchesTabs />

        </div>

      </AnimatedSection>

      <AnimatedSection delay={0.2}>

        <section
          className="
            mx-auto
            w-full
            max-w-7xl
            px-4
            py-12
            sm:px-6
            lg:px-8
          "
        >
          <Outlet />
        </section>

      </AnimatedSection>

    </main>
  );
};