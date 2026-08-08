import { motion } from "framer-motion";

import { standings } from "../../../data/matches";
import { SectionHeader } from "../../Shared";

import {
  QualificationLegend,
  StandingsGroup,
  TournamentInfo,
} from ".";

export const Standings = () => {
  return (
    <section
      className="
        min-h-screen
        bg-slate-50
        py-12
        md:py-16
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
          px-6
        "
      >
        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: .5,
          }}
        >
          <SectionHeader
            title="Tournament Standings"
            description="Track every team's position, points, goal difference, and recent form throughout the Rashid Abdalla Supacup."
          />
        </motion.div>

        {/* Tournament Information */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .5,
            delay: .1,
          }}
          className="mt-10"
        >
          <TournamentInfo />
        </motion.div>

        {/* Qualification Legend */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .5,
            delay: .2,
          }}
          className="mt-8"
        >
          <QualificationLegend />
        </motion.div>

        {/* Groups */}

        <div className="mt-12 space-y-10">
          {standings.map((group, index) => (
            <motion.div
              key={group.group}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: .5,
                delay: index * .1,
              }}
            >
              <StandingsGroup
                group={group}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};