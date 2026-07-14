import { sponsors } from "../../../constants";
import { SponsorCard } from ".";
import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const Sponsors = () => {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Sponsors & Partners
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            We proudly recognize the organizations that support and
            contribute to the success of the Rashid Abdallah Supacup.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {sponsors.map((sponsor) => (
            <SponsorCard
              key={sponsor.id}
              sponsor={sponsor}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <NavLink
            to="/about"
            className="inline-flex items-center gap-2 rounded-lg border border-amber-400 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-400 hover:text-white"
          >
            Learn More About Our Partners
            <FaArrowRight />
          </NavLink>
        </div>

      </div>
    </section>
  );
};