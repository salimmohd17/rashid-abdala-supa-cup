import {
  FaFutbol,
  FaTrophy,
  FaHandshake,
  FaTimesCircle,
  FaBullseye,
  FaShieldAlt,
  FaChartLine,
  FaStar,
} from "react-icons/fa";

export const TeamStats = ({ team }) => {
  const stats = team.statistics;

  const cards = [
    {
      title: "Matches",
      value: stats.matches,
      icon: FaFutbol,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Wins",
      value: stats.wins,
      icon: FaTrophy,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Draws",
      value: stats.draws,
      icon: FaHandshake,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Losses",
      value: stats.losses,
      icon: FaTimesCircle,
      color: "bg-red-100 text-red-600",
    },
    {
      title: "Goals For",
      value: stats.goalsScored,
      icon: FaBullseye,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Goals Against",
      value: stats.goalsConceded,
      icon: FaShieldAlt,
      color: "bg-slate-100 text-slate-700",
    },
    {
      title: "Goal Difference",
      value:
        stats.goalsScored - stats.goalsConceded > 0
          ? `+${stats.goalsScored - stats.goalsConceded}`
          : stats.goalsScored - stats.goalsConceded,
      icon: FaChartLine,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Points",
      value: stats.points,
      icon: FaStar,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <section className="mt-10">

      <h2 className="mb-6 text-2xl font-bold text-slate-900">
        Team Statistics
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
                transition
                hover:-translate-y-1
                hover:shadow-lg
              "
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-slate-500">
                    {card.title}
                  </p>

                  <h3 className="mt-2 text-3xl font-black text-slate-900">
                    {card.value}
                  </h3>

                </div>

                <div
                  className={`
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    text-2xl
                    ${card.color}
                  `}
                >
                  <Icon />
                </div>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
};