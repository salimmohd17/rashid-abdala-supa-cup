import { motion } from "framer-motion";

import {
  FaInfoCircle,
  FaTrophy,
} from "react-icons/fa";

import { Card } from "../../Shared";

export const TournamentInfo = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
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
      <Card>

        <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center">

          {/* Icon */}

          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-amber-100
              text-3xl
              text-amber-500
            "
          >
            <FaTrophy />
          </div>

          {/* Content */}

          <div className="flex-1">

            <div className="flex items-center gap-2">

              <FaInfoCircle className="text-amber-500" />

              <h3 className="text-2xl font-bold text-slate-900">

                Group Stage

              </h3>

            </div>

            <p className="mt-3 leading-7 text-slate-600">

              Every team plays the other teams in its group.

              <span className="font-semibold text-slate-800">
                {" "}The top two teams{" "}
              </span>

              with the highest number of points qualify for the

              <span className="font-semibold text-amber-600">
                {" "}Quarter Finals.
              </span>

            </p>

          </div>

        </div>

      </Card>
    </motion.div>
  );
}