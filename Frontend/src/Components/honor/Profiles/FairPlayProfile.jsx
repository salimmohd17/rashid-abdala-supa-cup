import { useParams } from "react-router-dom";

import { fairPlay } from "../../../data/honor";


import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaTrophy,
  FaHandshake,
  FaShieldAlt,
} from "react-icons/fa";


import { ProfileHero } from "../profileParts/ProfileHero";

import { BackButton } from "../profileParts/BackButton";

import { ProfileInfoCard } from "../profileParts/ProfileInfoCard";

import { ProfileStatCard } from "../profileParts/ProfileStatCard";



export const FairPlayProfile = () => {


  const { id } = useParams();



  const team = fairPlay.find(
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

        Fair Play Team Not Found

      </div>

    );

  }





  return (

    <main className="bg-slate-50 min-h-screen">


      <ProfileHero

        image={team.coverImage || team.image}

        badge={`${team.year} Fair Play Winner`}

        title={team.team || team.name}

        subtitle={team.nickname || team.subtitle}

        color="green"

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



          {/* Team Profile */}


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

              {team.team || team.name}

            </h2>




            <p className="
              text-center
              italic
              text-green-600
              mt-3
            ">
              "{team.slogan}"
            </p>





            <p className="
              text-center
              text-slate-600
              mt-6
              leading-8
            ">

              {team.description}

            </p>


          </div>







          {/* Details */}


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
                Club Information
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
                Fair Play Statistics
              </h2>





              <div
                className="
                  grid
                  md:grid-cols-4
                  gap-6
                "
              >



                <ProfileStatCard

                  icon={<FaHandshake />}

                  value={team.yellowCards}

                  label="Yellow Cards"

                  color="text-yellow-500"

                />




                <ProfileStatCard

                  icon={<FaShieldAlt />}

                  value={team.redCards}

                  label="Red Cards"

                  color="text-red-500"

                />





                <ProfileStatCard

                  icon={<FaUsers />}

                  value={team.fouls}

                  label="Fouls"

                  color="text-blue-500"

                />





                <ProfileStatCard

                  icon={<FaTrophy />}

                  value={team.award}

                  label="Award"

                  color="text-green-600"

                />


              </div>



            </div>






          </div>


        </div>



      </section>


    </main>

  );

};