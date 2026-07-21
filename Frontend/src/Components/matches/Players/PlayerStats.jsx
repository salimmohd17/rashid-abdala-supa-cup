import { motion } from "framer-motion";

import {
  FaFutbol,
  FaBullseye,
  FaRunning,
  FaStar,
} from "react-icons/fa";

export const PlayerStats = ({ statistics }) => {

  const stats = [

    {
      id: 1,
      title: "Goals",
      value: statistics.goals,
      icon: <FaFutbol />,
      color: "text-amber-500",
      bg: "bg-amber-50",
    },

    {
      id: 2,
      title: "Assists",
      value: statistics.assists,
      icon: <FaBullseye />,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },

    {
      id: 3,
      title: "Appearances",
      value: statistics.appearances,
      icon: <FaRunning />,
      color: "text-green-500",
      bg: "bg-green-50",
    },

    {
      id: 4,
      title: "Rating",
      value: statistics.rating,
      icon: <FaStar />,
      color: "text-yellow-500",
      bg: "bg-yellow-50",
    },

  ];

  return (

    <section className="mt-12">

      <h2 className="mb-8 text-3xl font-black text-slate-900">

        Season Statistics

      </h2>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat, index) => (

          <motion.div

            key={stat.id}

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
              duration: .4,
              delay: index * .1,
            }}

            whileHover={{
              y: -6,
            }}

            className="
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-8
              shadow-sm
              transition
              hover:shadow-lg
            "

          >

            <div
              className={`
                ${stat.bg}
                ${stat.color}

                mb-6
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                text-3xl
              `}
            >

              {stat.icon}

            </div>

            <h3 className="text-4xl font-black">

              {stat.value}

            </h3>

            <p className="mt-2 text-slate-500">

              {stat.title}

            </p>

          </motion.div>

        ))}

      </div>

    </section>

  );

};