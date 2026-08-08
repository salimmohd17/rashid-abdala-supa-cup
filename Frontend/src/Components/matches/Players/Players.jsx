import { motion } from "framer-motion";

import { players } from "../../../data/matches";

import { SectionHeader } from "../../Shared";
import { PlayersGrid } from ".";

export const Players = () => {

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

        <SectionHeader
          title="Tournament Players"
          description="Discover the talented footballers representing their clubs in the Rashid Abdalla Supacup."
        />

        <motion.div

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
            duration: 0.6,
            delay: 0.2,
          }}

          className="mt-12"

        >

          <PlayersGrid
            players={players}
          />

        </motion.div>

      </div>

    </section>

  );

};