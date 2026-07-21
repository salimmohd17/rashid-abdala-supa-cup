import { motion } from "framer-motion";

import { PlayerCard } from ".";
import { EmptyState } from "../../Shared";

export const PlayersGrid = ({ players }) => {

  if (!players.length) {

    return (

      <EmptyState
        title="No Players Available"
        description="Players will appear here once they are added."
      />

    );

  }

  return (

    <div className="
      grid
      gap-8
      md:grid-cols-2
      lg:grid-cols-3
      xl:grid-cols-4
    ">

      {players.map((player, index) => (

        <motion.div

          key={player.id}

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
            delay: index * 0.08,
          }}

        >

          <PlayerCard
            player={player}
          />

        </motion.div>

      ))}

    </div>

  );

};