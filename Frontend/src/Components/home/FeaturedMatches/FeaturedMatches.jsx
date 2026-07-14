import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { featuredMatches } from "../../../constants";
import { MatchCard } from ".";

export const FeaturedMatches = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Featured Matches
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Don't miss the next exciting fixtures in the Rashid Abdala Super Cup.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredMatches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <NavLink
            to="/matches/fixtures"
            className="inline-flex items-center gap-2 rounded-lg border border-amber-400 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-400 hover:text-white"
          >
            View All Fixtures
            <FaArrowRight />
          </NavLink>
        </div>
      </div>
    </section>
  );
};