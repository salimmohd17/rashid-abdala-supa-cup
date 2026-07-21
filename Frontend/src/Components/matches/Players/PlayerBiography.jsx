import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

export const PlayerBiography = ({ biography }) => {

  return (

    <motion.section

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

      className="mt-14"

    >

      <h2 className="mb-8 text-3xl font-black text-slate-900">

        Biography

      </h2>

      <div
        className="
          rounded-3xl
          border
          border-slate-200
          bg-white
          p-8
          shadow-sm
        "
      >

        <FaQuoteLeft
          className="
            mb-6
            text-4xl
            text-amber-500
          "
        />

        <p
          className="
            text-lg
            leading-9
            text-slate-600
          "
        >

          {biography}

        </p>

      </div>

    </motion.section>

  );

};