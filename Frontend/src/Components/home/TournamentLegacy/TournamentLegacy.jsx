import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { LegacyCard } from "."
import { tournamentLegacy } from "../../../constants";
export const TournamentLegacy = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Tournament Legacy
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
           Celebrating the champions who have shaped
           the legacy of the Rashid Abdalla Super Cup.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tournamentLegacy.map((legacy) => (
            <LegacyCard
              key={legacy.id}
              legacy={legacy}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <NavLink
            to="/about"
            className="inline-flex items-center gap-2 rounded-lg border border-amber-400 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-400 hover:text-white"
          >
            View All History
            <FaArrowRight />
          </NavLink>
        </div>
      </div>
    </section>
  );
};