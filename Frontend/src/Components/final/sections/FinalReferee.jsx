import { FaUserTie } from "react-icons/fa";

import {
  OfficialCard,
  SummaryItem,
} from "../cards";

import {
  getOfficials,
  getOfficialsSummary,
} from "../../../data/champions/officials";

export const FinalReferee = ({ team }) => {
  if (!team?.final) return null;

  const officials = getOfficials(team);
  const summary = getOfficialsSummary(team);

  return (
    <section className="space-y-10">

      {/* Heading */}

      <div className="text-center">

        <span className="font-bold uppercase tracking-[5px] text-amber-500">
          Match Officials
        </span>

        <h2 className="mt-3 text-4xl font-black text-slate-800">
          Officiating Team
        </h2>

        <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-500">
          The officials responsible for ensuring a fair,
          professional and well-managed Rashid Abdalla
          Super Cup Final.
        </p>

      </div>

      {/* Officials */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">

        {officials.map((official) => (

          <OfficialCard
            key={official.title}
            {...official}
          />

        ))}

      </div>

      {/* Summary */}

      <div
        className="
          rounded-3xl
          bg-gradient-to-r
          from-slate-900
          to-slate-800
          p-10
          text-white
        "
      >

        <div className="mb-8 flex items-center gap-4">

          <FaUserTie className="text-4xl text-amber-400" />

          <h3 className="text-3xl font-black">
            Match Officials Summary
          </h3>

        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {summary.map((item) => (

            <SummaryItem
              key={item.label}
              {...item}
            />

          ))}

        </div>

      </div>

    </section>
  );
};