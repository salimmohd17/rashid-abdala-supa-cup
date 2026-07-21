import { motion } from "framer-motion";

import {
  FaGlobeAfrica,
  FaBirthdayCake,
  FaRulerVertical,
  FaWeightHanging,
  FaShoePrints,
} from "react-icons/fa";

export const PlayerInformation = ({ player }) => {

  const information = [

    {
      id: 1,
      icon: <FaGlobeAfrica />,
      title: "Nationality",
      value: player.nationality,
    },

    {
      id: 2,
      icon: <FaBirthdayCake />,
      title: "Date of Birth",
      value: player.dateOfBirth,
    },

    {
      id: 3,
      icon: <FaRulerVertical />,
      title: "Height",
      value: player.height,
    },

    {
      id: 4,
      icon: <FaWeightHanging />,
      title: "Weight",
      value: player.weight,
    },

    {
      id: 5,
      icon: <FaShoePrints />,
      title: "Preferred Foot",
      value: player.preferredFoot,
    },

  ];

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

        Personal Information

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

        <div
          className="
            grid
            gap-6
            md:grid-cols-2
          "
        >

          {information.map((item) => (

            <div

              key={item.id}

              className="
                flex
                items-center
                gap-4
                rounded-2xl
                bg-slate-50
                p-5
              "

            >

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-amber-100
                  text-xl
                  text-amber-600
                "
              >

                {item.icon}

              </div>

              <div>

                <p className="text-sm text-slate-500">

                  {item.title}

                </p>

                <h3 className="font-bold text-slate-900">

                  {item.value}

                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </motion.section>

  );

};