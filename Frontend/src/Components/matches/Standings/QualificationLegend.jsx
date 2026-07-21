import { motion } from "framer-motion";

import {
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

export const QualificationLegend = () => {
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
      className="
        mb-10
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
      "
    >
      <div className="flex flex-wrap items-center gap-6">

        <h3 className="text-lg font-bold text-slate-900">
          Qualification Legend
        </h3>

        {/* Qualified */}

        <div
          className="
            flex
            items-center
            gap-3
            rounded-xl
            bg-green-50
            px-4
            py-2
          "
        >
          <FaCheckCircle className="text-lg text-green-600" />

          <span className="font-medium text-green-700">
            Qualified for Quarter Finals
          </span>
        </div>

        {/* Eliminated */}

        <div
          className="
            flex
            items-center
            gap-3
            rounded-xl
            bg-red-50
            px-4
            py-2
          "
        >
          <FaTimesCircle className="text-lg text-red-600" />

          <span className="font-medium text-red-700">
            Eliminated
          </span>
        </div>

      </div>
    </motion.div>
  );
}