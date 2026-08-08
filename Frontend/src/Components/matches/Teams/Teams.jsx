import { motion } from "framer-motion";

import { teams } from "../../../data/matches";
import { SectionHeader } from "../../Shared";
import { TeamsGrid } from ".";


export const Teams = () => {

  return (

    <section className="
      min-h-screen
      bg-slate-50
      py-12
      md:py-16
    ">

      <div className="
        mx-auto
        max-w-7xl
        px-6
      ">


        <SectionHeader
          title="Tournament Teams"
          description="Meet every team competing in the Rashid Abdalla Supacup and learn about their coaches, home grounds, and squad details."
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

          <TeamsGrid
            teams={teams}
          />

        </motion.div>


      </div>

    </section>

  );

};