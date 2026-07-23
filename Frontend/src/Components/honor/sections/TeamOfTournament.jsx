import { teamOfTournament } from "../../../Data/honor";

import { TeamOfTournamentCard } from "../cards/TeamOfTournamentCard";

import { SectionHeader } from "../SectionHeader";



export const TeamOfTournament = () => {

  return (

    <section className="bg-white py-20">


      <SectionHeader

        badge="Team of the Tournament"

        title="Best XI"

        description="
          The eleven outstanding players selected for their exceptional
          performances throughout the Rashid Abdalla Super Cup.
        "

      />



      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
        "
      >


        {teamOfTournament.map((team) => (

          <TeamOfTournamentCard

            key={team.id}

            team={team}

          />

        ))}


      </div>



    </section>

  );

};