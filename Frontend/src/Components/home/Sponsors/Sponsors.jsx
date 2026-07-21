import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import { sponsors } from "../../../constants";

import { SponsorCard } from ".";
import { SectionHeader } from "../../Shared";

export const Sponsors = () => {
  return (
    <motion.section
      className="bg-slate-50 py-16"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}

        <SectionHeader
          title="Sponsors & Partners"
          description="We proudly recognize the organizations that support and contribute to the success of the Rashid Abdalla Super Cup."
        />

        {/* Mobile */}

        <div className="mt-12 md:hidden">
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scrollbar-hide">
            {sponsors.map((sponsor, index) => (
              <div
                key={sponsor.id}
                className="w-64 flex-shrink-0 snap-center"
              >
                <SponsorCard
                  sponsor={sponsor}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop */}

        <div className="relative mt-12 hidden overflow-hidden md:block">
          <div className="flex w-max animate-sponsors gap-6">
            {[...sponsors, ...sponsors].map((sponsor, index) => (
              <div
                key={`${sponsor.id}-${index}`}
                className="w-64 flex-shrink-0"
              >
                <SponsorCard
                  sponsor={sponsor}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}

        <div className="mt-12 flex justify-center">
          <NavLink
            to="/about"
            className="group inline-flex items-center gap-2 rounded-xl border border-amber-500 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-500 hover:text-white"
          >
            Learn More About Our Partners

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </NavLink>
        </div>
      </div>
    </motion.section>
  );
};