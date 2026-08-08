import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

import { LegacyCard } from ".";
import { champions } from "../../../data/honor";
import { SectionHeader } from "../../Shared";

export const TournamentLegacy = () => {
  return (
    <motion.section
      className="bg-slate-50 py-20"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <SectionHeader
          title="Tournament Legacy"
          description="Celebrating the champions who have shaped the legacy of the Rashid Abdalla Super Cup."
        />

        {/* Legacy Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {champions.map((team, index) => (
          
                    <div 
                      key={team.id}
                      delay={index * 0.08}
                    >
          
                      <LegacyCard team={team} />
          
                    </div>
          
                  ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <NavLink
            to="/about"
            className="group inline-flex items-center gap-2 rounded-xl border border-amber-500 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-500 hover:text-white"
          >
            View Tournament History

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </NavLink>
        </div>
      </div>
    </motion.section>
  );
};