import { useParams } from "react-router-dom";


import { teamOfTournament } from "../../../Data/honor"


import {
  FaUsers,
  FaShieldAlt,
  FaChalkboardTeacher,
  FaFutbol,
} from "react-icons/fa";



import { ProfileHero } from "../profileParts/ProfileHero";

import { BackButton } from "../profileParts/BackButton";

import { ProfileInfoCard } from "../profileParts/ProfileInfoCard";

import { ProfileStatCard } from "../profileParts/ProfileStatCard";


import { FormationCard } from "../teamFormation/FormationCard";

import { StartingXI } from "../teamFormation/StartingXI";

import { Bench } from "../teamFormation/Bench";

import { TeamGallery } from "../teamFormation/TeamGallery";





export const TeamOfTournamentProfile = () => {



  const { id } = useParams();




  const team = teamOfTournament.find(
    (item)=> item.id === Number(id)
  );





  if(!team){

    return (

      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          text-3xl
          font-bold
        "
      >

        Team Not Found

      </div>

    );

  }







  return (

    <main className="bg-slate-50 min-h-screen">





      <ProfileHero


        image={team.coverImage || team.image}


        badge={`${team.year} Team of the Tournament`}


        title={team.name}


        subtitle={team.subtitle}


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





          {/* Main Profile */}



          <div
            className="
              bg-white
              rounded-3xl
              shadow-lg
              p-8
            "
          >



            <img

              src={team.logo || team.image}

              alt={team.name}

              className="
                w-40
                h-40
                rounded-full
                object-cover
                mx-auto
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

              {team.name}

            </h2>






            <p
              className="
                text-center
                italic
                text-amber-500
                mt-3
              "
            >

              "{team.slogan}"

            </p>






            <p
              className="
                text-center
                text-slate-600
                mt-6
                leading-8
              "
            >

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



              <h2
                className="
                  text-3xl
                  font-black
                  mb-8
                "
              >

                Team Information

              </h2>






              <div
                className="
                  grid
                  md:grid-cols-2
                  gap-6
                "
              >



                <ProfileInfoCard

                  icon={<FaShieldAlt />}

                  title="Formation"

                  value={team.formation}

                />





                <ProfileInfoCard

                  icon={<FaUsers />}

                  title="Players"

                  value={team.players}

                />





                <ProfileInfoCard

                  icon={<FaFutbol />}

                  title="Clubs"

                  value={team.clubs}

                />





                <ProfileInfoCard

                  icon={<FaChalkboardTeacher />}

                  title="Coach"

                  value={team.coach}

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



              <h2
                className="
                  text-3xl
                  font-black
                  mb-8
                "
              >

                Tournament Statistics

              </h2>





              <div
                className="
                  grid
                  md:grid-cols-4
                  gap-6
                "
              >



                {team.stats?.map((stat)=>(


                  <ProfileStatCard


                    key={stat.label}


                    value={stat.value}


                    label={stat.label}


                  />


                ))}



              </div>


            </div>









            <FormationCard

              formation={team.formation}

            />






            <StartingXI

              players={team.startingXI}

            />







            <Bench

              players={team.bench}

            />







            <TeamGallery

              images={team.gallery}

            />





          </div>





        </div>






      </section>





    </main>

  );

};