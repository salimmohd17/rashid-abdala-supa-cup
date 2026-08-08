import { motion } from "framer-motion";

import { results } from "../../../data/matches";
import { ResultsGrid } from ".";
import { SectionHeader } from "../../Shared";


export const Results = () => {

  return (

    <section className="min-h-screen bg-slate-50 py-12 md:py-16">

      <div className="mx-auto max-w-7xl px-6">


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
            duration: 0.5,
          }}

        >

          <SectionHeader
            title="Match Results"
            description="Browse completed matches and final scores from the Rashid Abdalla Supacup tournament."
          />

        </motion.div>



        {/* Results */}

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

          <ResultsGrid
            results={results}
          />

        </motion.div>


      </div>


    </section>

  );

};