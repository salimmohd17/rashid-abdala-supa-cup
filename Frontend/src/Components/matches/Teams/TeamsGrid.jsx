import { motion } from "framer-motion";

import { TeamCard } from ".";
import { EmptyState } from "../../Shared";


export const TeamsGrid = ({ teams }) => {


  if (!teams.length) {

  return (

    <EmptyState
      title="No Teams Available"
      description="Tournament teams will appear here."
    />

  );

}



  return (

    <div className="
      grid
      gap-8
      md:grid-cols-2
      xl:grid-cols-3
    ">


      {teams.map((team, index) => (

        <motion.div

          key={team.id}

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

          <TeamCard
            team={team}
          />


        </motion.div>

      ))}


    </div>

  );

};