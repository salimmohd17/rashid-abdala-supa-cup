import { fairPlay } from "../Data/fairPlay";
import FairPlayCard from "./FairPlayCard";

export default function FairPlay() {
  return (
    <section className="py-20 bg-slate-50">

      {/* Heading */}

      <div className="max-w-7xl mx-auto px-6 text-center">

        <span className="uppercase tracking-[5px] text-green-600 font-bold">
          Fair Play Award
        </span>

        <h2 className="mt-4 text-4xl md:text-5xl font-black text-slate-800">
          Fair Play Champions
        </h2>

        <p className="mt-6 max-w-3xl mx-auto text-slate-500 leading-8">
          Celebrating clubs that demonstrated outstanding discipline,
          professionalism, respect and sportsmanship throughout the
          Rashid Abdalla Super Cup.
        </p>

      </div>

      {/* Cards */}

      <div className="max-w-7xl mx-auto px-6 mt-16">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">

          {fairPlay.map((team) => (
            <FairPlayCard
              key={team.id}
              team={team}
            />
          ))}

        </div>

      </div>

      {/* Bottom Banner */}

      <div className="max-w-7xl mx-auto px-6 mt-20">

        <div className="rounded-3xl bg-gradient-to-r from-green-600 to-emerald-500 text-white p-10">

          <div className="grid lg:grid-cols-3 gap-10 text-center">

            <div>

              <h3 className="text-5xl font-black">
                {fairPlay.length}
              </h3>

              <p className="mt-2 text-green-100 uppercase tracking-widest">
                Award Winners
              </p>

            </div>

            <div>

              <h3 className="text-5xl font-black">
                0
              </h3>

              <p className="mt-2 text-green-100 uppercase tracking-widest">
                Red Cards by Winners
              </p>

            </div>

            <div>

              <h3 className="text-5xl font-black">
                Fair
              </h3>

              <p className="mt-2 text-green-100 uppercase tracking-widest">
                Respect • Discipline • Integrity
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}