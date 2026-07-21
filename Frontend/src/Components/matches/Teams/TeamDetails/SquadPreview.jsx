import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaHashtag,
} from "react-icons/fa";

export const SquadPreview = ({ team }) => {
  const previewPlayers = team.squad.slice(0, 4);

  return (
    <section className="mt-12">

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-slate-900">
            Squad Preview
          </h2>

          <p className="mt-1 text-slate-600">
            Meet some of the key players representing {team.name}.
          </p>

        </div>

        <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
          {team.squadSize} Players
        </span>

      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {previewPlayers.map((player) => (

          <article
            key={player.id}
            className="
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-sm
              transition
              hover:-translate-y-1
              hover:shadow-lg
            "
          >

            <div className="p-6 text-center">

              <img
                src={player.photo}
                alt={player.name}
                className="
                  mx-auto
                  h-24
                  w-24
                  rounded-full
                  border-4
                  border-amber-100
                  object-cover
                "
              />

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {player.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {player.position}
              </p>

              <div
                className="
                  mt-4
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-slate-100
                  px-4
                  py-2
                  text-sm
                  font-semibold
                "
              >

                <FaHashtag className="text-amber-500" />

                {player.number}

              </div>

            </div>

          </article>

        ))}

      </div>

      <div className="mt-8 text-center">

        <Link
          to="/players"
          className="
            inline-flex
            items-center
            gap-2
            rounded-xl
            bg-amber-500
            px-6
            py-3
            font-semibold
            text-white
            transition
            hover:bg-amber-600
          "
        >

          View Full Squad

          <FaArrowRight />

        </Link>

      </div>

    </section>
  );
};