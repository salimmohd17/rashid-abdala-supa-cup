import { motion } from "framer-motion";

import {
  FaFutbol,
  FaChartLine,
  FaUsers,
  FaRegCreditCard,
  FaTimesCircle,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  Card,
  EmptyState,
} from "../../Shared";

import {
  calculateTournamentSummary,
} from "../../../utils/statistics";


export const TournamentSummary = ({ results = [] }) => {


  // Empty data check

  if (results.length === 0) {

    return (

      <EmptyState

        title="No Tournament Data"

        description="
        Statistics will appear once matches
        have been played.
        "

      />

    );

  }



  // Calculate statistics

  const summary = calculateTournamentSummary(results);



  const cards = [

    {
      title: "Matches Played",
      value: summary.matchesPlayed,
      icon: FaCalendarAlt,
    },


    {
      title: "Total Goals",
      value: summary.totalGoals,
      icon: FaFutbol,
    },


    {
      title: "Goals Per Match",
      value: summary.goalsPerMatch,
      icon: FaChartLine,
    },


    {
      title: "Yellow Cards",
      value: summary.yellowCards,
      icon: FaRegCreditCard,
    },


    {
      title: "Red Cards",
      value: summary.redCards,
      icon: FaTimesCircle,
    },


    {
      title: "Attendance",
      value: summary.attendance.toLocaleString(),
      icon: FaUsers,
    },

  ];



  return (

    <section className="mb-12">


      <h2
        className="
          mb-6
          text-2xl
          font-bold
          text-slate-900
        "
      >

        Tournament Overview

      </h2>



      <div
        className="
          grid
          gap-6
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >


        {cards.map((card, index) => {


          const Icon = card.icon;



          return (

            <motion.div

              key={card.title}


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


              <Card>


                <div
                  className="
                    flex
                    items-center
                    gap-5
                    p-6
                  "
                >



                  {/* Icon */}

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-2xl
                      bg-amber-100
                      text-2xl
                      text-amber-600
                    "
                  >

                    <Icon />

                  </div>





                  {/* Information */}

                  <div>


                    <p
                      className="
                        text-sm
                        text-slate-500
                      "
                    >

                      {card.title}

                    </p>



                    <h3
                      className="
                        mt-1
                        text-3xl
                        font-black
                        text-slate-900
                      "
                    >

                      {card.value}

                    </h3>



                  </div>


                </div>


              </Card>



            </motion.div>


          );


        })}



      </div>



    </section>

  );

};