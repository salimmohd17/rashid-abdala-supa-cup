import { useParams } from "react-router-dom";

import { champions } from "../../../Data/honor";


import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaTrophy,
  FaFutbol,
  FaShieldAlt,
} from "react-icons/fa";


import { ProfileHero } from "../profileParts/ProfileHero";

import { BackButton } from "../profileParts/BackButton";

import { ProfileInfoCard } from "../profileParts/ProfileInfoCard";

import { ProfileStatCard } from "../profileParts/ProfileStatCard";



export const ChampionProfile = () => {


  const { id } = useParams();



  const team = champions.find(
    (item) => item.id === Number(id)
  );



  if (!team) {

    return (

      <div className="
        min-h-screen
        flex
        items-center
        justify-center
        text-3xl
        font-bold
      ">

        Champion Not Found

      </div>

    );

  }





  return (

    <main className="bg-slate-50 min-h-screen">



      <ProfileHero

        image={team.coverImage}

        badge={`${team.year} Champions`}

        title={team.team}

        subtitle={team.nickname}

      />





      <section
        className="
          max-w-7xl
          mx-auto
          px-6
          py-16
        "
      >


        <BackButton />





        <div
          className="
            grid
            lg:grid-cols-3
            gap-10
          "
        >





          {/* Club Card */}

          <div
            className="
              bg-white
              rounded-3xl
              shadow-lg
              p-8
            "
          >


            <img

              src={team.logo}

              alt={team.team}

              className="
                w-40
                h-40
                mx-auto
                rounded-full
                object-contain
              "

            />



            <h2
              className="
                text-center
                text-3xl
                font-black
                mt-6
              "
            >
              {team.team}
            </h2>



            <p className="
              text-center
              italic
              text-amber-500
              mt-3
            ">
              "{team.slogan}"
            </p>




            <p className="
              mt-6
              text-center
              leading-8
              text-slate-600
            ">
              {team.description}
            </p>



          </div>








          {/* Information */}


          <div
            className="
              lg:col-span-2
              space-y-8
            "
          >



            <div
              className="
                bg-white
                rounded-3xl
                shadow-lg
                p-8
              "
            >


              <h2 className="
                text-3xl
                font-black
                mb-8
              ">
                Championship Information
              </h2>



              <div
                className="
                  grid
                  md:grid-cols-2
                  gap-6
                "
              >


                <ProfileInfoCard

                  icon={<FaCalendarAlt />}

                  title="Founded"

                  value={team.founded}

                />



                <ProfileInfoCard

                  icon={<FaMapMarkerAlt />}

                  title="Stadium"

                  value={team.stadium}

                />



                <ProfileInfoCard

                  icon={<FaUsers />}

                  title="Coach"

                  value={team.coach}

                />



                <ProfileInfoCard

                  icon={<FaTrophy />}

                  title="Captain"

                  value={team.captain}

                />


              </div>


            </div>








            {/* Statistics */}


            <div
              className="
                bg-white
                rounded-3xl
                shadow-lg
                p-8
              "
            >

              <h2 className="
                text-3xl
                font-black
                mb-8
              ">
                Tournament Statistics
              </h2>



              <div
                className="
                  grid
                  md:grid-cols-4
                  gap-6
                "
              >


                {team.stats?.map((stat) => (


                  <ProfileStatCard

                    key={stat.label}

                    value={stat.value}

                    label={stat.label}


                  />


                ))}


              </div>


            </div>





            {/* Final */}

            <div
              className="
                bg-gradient-to-r
                from-amber-500
                to-orange-500
                rounded-3xl
                p-8
                text-white
              "
            >


              <div className="flex items-center gap-4">

                <FaFutbol className="text-4xl" />


                <div>

                  <p className="text-white/70">
                    Final Score
                  </p>


                  <h2 className="text-4xl font-black">
                    {team.final?.score}
                  </h2>

                </div>


              </div>


            </div>



          </div>



        </div>



      </section>



    </main>

  );

};