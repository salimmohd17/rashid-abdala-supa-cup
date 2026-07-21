import { Outlet } from "react-router-dom";

import { MatchesHero } from "./MatchesHero";
import { MatchesTabs } from "./MatchesTabs";

export const Matches = () => {
  return (
    <main className="min-h-screen bg-slate-50">

      <div className="space-y-8">

        <MatchesHero />

        <MatchesTabs />

        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </section>

      </div>

    </main>
  );
};