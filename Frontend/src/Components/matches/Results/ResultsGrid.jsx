import { motion } from "framer-motion";

import { ResultCard } from ".";


export const ResultsGrid = ({ results }) => {


  if (!results.length) {

    return (

      <div className="
        rounded-3xl
        bg-white
        py-16
        text-center
        shadow-sm
      ">

        <h3 className="
          text-xl
          font-bold
          text-slate-800
        ">
          No Results Available
        </h3>


        <p className="
          mt-2
          text-slate-500
        ">
          Completed matches will appear here.
        </p>


      </div>

    );

  }



  return (

    <div className="
      grid
      gap-8
      md:grid-cols-2
      xl:grid-cols-3
    ">


      {results.map((result, index) => (

        <motion.div

          key={result.id}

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
            duration: 0.5,
            delay: index * 0.1,
          }}

        >

          <ResultCard
            result={result}
          />


        </motion.div>


      ))}


    </div>

  );

};