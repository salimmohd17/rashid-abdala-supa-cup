import { motion } from "framer-motion";
import { FaTrophy } from "react-icons/fa";

import { Card } from "../../Shared";
import { StandingsTable } from ".";

export const StandingsGroup = ({ group }) => {
  return (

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
      }}

    >

      <Card className="overflow-hidden">

        {/* Header */}

        <div
          className="
            flex
            items-center
            justify-between
            bg-gradient-to-r
            from-slate-900
            via-slate-800
            to-slate-900
            px-6
            py-5
            text-white
          "
        >

          <div className="flex items-center gap-4">

            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-amber-500
                text-xl
              "
            >

              <FaTrophy />

            </div>

            <div>

              <h3 className="text-2xl font-bold">

                {group.group}

              </h3>

              <p className="text-sm text-slate-300">

                Group Stage Standings

              </p>

            </div>

          </div>

          <span
            className="
              rounded-full
              bg-white/10
              px-4
              py-2
              text-sm
              font-medium
            "
          >

            {group.teams.length} Teams

          </span>

        </div>

        {/* Table */}

        <StandingsTable
          teams={group.teams}
        />

      </Card>

    </motion.div>

  );
};