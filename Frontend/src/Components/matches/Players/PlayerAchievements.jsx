import { motion } from "framer-motion";
import { FaTrophy } from "react-icons/fa";

export const PlayerAchievements = ({ achievements }) => {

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

        Achievements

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
            gap-5
            md:grid-cols-2
            xl:grid-cols-3
          "
        >

          {achievements.map((achievement, index) => (

            <motion.div

              key={index}

              initial={{
                opacity: 0,
                scale: .9,
              }}

              whileInView={{
                opacity: 1,
                scale: 1,
              }}

              viewport={{
                once: true,
              }}

              transition={{
                delay: index * .1,
              }}

              whileHover={{
                y: -5,
              }}

              className="
                flex
                items-center
                gap-4
                rounded-2xl
                border
                border-amber-200
                bg-gradient-to-r
                from-amber-50
                to-yellow-50
                p-5
              "

            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-amber-500
                  text-2xl
                  text-white
                "
              >

                <FaTrophy />

              </div>

              <div>

                <h3
                  className="
                    font-bold
                    text-slate-900
                  "
                >

                  {achievement}

                </h3>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </motion.section>

  );

};