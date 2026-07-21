import {
  FaCheck,
  FaEquals,
  FaTimes,
} from "react-icons/fa";

export const RecentForm = ({ team }) => {
  const matches = team.recentMatches.slice(0, 5);

  const getBadge = (result) => {
    switch (result) {
      case "W":
        return {
          icon: <FaCheck />,
          color: "bg-green-500 text-white",
          label: "Win",
        };

      case "D":
        return {
          icon: <FaEquals />,
          color: "bg-yellow-500 text-white",
          label: "Draw",
        };

      case "L":
        return {
          icon: <FaTimes />,
          color: "bg-red-500 text-white",
          label: "Loss",
        };

      default:
        return {
          icon: null,
          color: "bg-slate-400 text-white",
          label: result,
        };
    }
  };

  return (
    <section className="mt-12">

      <div className="mb-6">

        <h2 className="text-2xl font-bold text-slate-900">
          Recent Form
        </h2>

        <p className="mt-1 text-slate-600">
          Performance in the last five matches.
        </p>

      </div>

      {/* Form Badges */}

      <div className="mb-8 flex flex-wrap gap-3">

        {team.form.map((result, index) => {
          const badge = getBadge(result);

          return (
            <div
              key={index}
              title={badge.label}
              className={`
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                text-lg
                shadow-sm
                ${badge.color}
              `}
            >
              {badge.icon}
            </div>
          );
        })}

      </div>

      {/* Match History */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

        {matches.map((match, index) => (

          <div
            key={match.id}
            className={`
              flex
              items-center
              justify-between
              p-5
              ${
                index !== matches.length - 1
                  ? "border-b border-slate-100"
                  : ""
              }
            `}
          >

            <div>

              <h4 className="font-semibold text-slate-900">
                {team.name} vs {match.opponent}
              </h4>

              <p className="mt-1 text-sm text-slate-500">
                {match.date}
              </p>

            </div>

            <div className="flex items-center gap-4">

              <span className="font-bold text-slate-900">
                {match.ourScore} - {match.opponentScore}
              </span>

              <span
                className={`
                  rounded-full
                  px-3
                  py-1
                  text-sm
                  font-semibold
                  ${
                    match.result === "W"
                      ? "bg-green-100 text-green-700"
                      : match.result === "D"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }
                `}
              >
                {match.result}
              </span>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};