import {
  ScoreBadge,
  ScoreInfoCard,
  ScoreTeamCard,
} from "../cards";

import {
  getScoreCard,
  getScoreInfo,
} from "../../../data/champions";

export const FinalScoreCard = ({ team }) => {
  const score = getScoreCard(team);
  const info = getScoreInfo(team);

  return (
    <section
      className="
        rounded-3xl
        bg-white
        p-10
        shadow-xl
      "
    >

      <div className="grid items-center gap-8 lg:grid-cols-3">

        <ScoreTeamCard
          {...score.home}
        />

        <ScoreBadge
          score={score.score}
        />

        <ScoreTeamCard
          {...score.away}
        />

      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

        {info.map((item) => (

          <ScoreInfoCard
            key={item.title}
            {...item}
          />

        ))}

      </div>

    </section>
  );
};