import { fairPlay } from "../../../data/honor";

import { FairPlayCard } from "../cards/FairPlayCard";

import { SectionHeader } from "../SectionHeader";


export const FairPlay = () => {

  return (
    <section className="bg-slate-50 py-20">


      <SectionHeader

        badge="Fair Play Award"

        title="Fair Play Champions"

        badgeColor="text-green-600"

        description="
          Celebrating clubs that demonstrated outstanding discipline,
          professionalism, respect and sportsmanship throughout the
          Rashid Abdalla Super Cup.
        "

      />



      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3
          gap-10
          max-w-7xl
          mx-auto
          px-6
        "
      >

        {fairPlay.map((team) => (

          <FairPlayCard

            key={team.id}

            team={team}

          />

        ))}

      </div>




      {/* Summary Banner */}

      <div className="max-w-7xl mx-auto px-6 mt-20">


        <div
          className="
            rounded-3xl
            bg-gradient-to-r
            from-green-600
            to-emerald-500
            p-10
            text-white
          "
        >

          <div className="grid gap-10 text-center lg:grid-cols-3">


            <Summary
              value={fairPlay.length}
              label="Award Winners"
            />



            <Summary
              value="0"
              label="Red Cards by Winners"
            />



            <Summary
              value="Fair"
              label="Respect • Discipline • Integrity"
            />


          </div>

        </div>


      </div>


    </section>
  );
};





const Summary = ({
  value,
  label,
}) => (

  <div>

    <h3 className="text-5xl font-black">
      {value}
    </h3>


    <p className="mt-2 uppercase tracking-widest text-green-100">
      {label}
    </p>


  </div>

);