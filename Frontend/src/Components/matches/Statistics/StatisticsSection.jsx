import { Card, EmptyState } from "../../Shared";

import { StatisticsTable } from ".";


export const StatisticsSection = ({
  title,
  data,
  statKey,
  statLabel,
  statColor,
}) => {


  return (

    <Card>


      <div
        className="
          bg-slate-900
          px-6
          py-4
          text-white
        "
      >

        <h3 className="text-xl font-semibold">
          {title}
        </h3>

      </div>



      {
        data.length === 0 ? (

          <EmptyState
            title="No Statistics Available"
            description="Statistics will appear when tournament data is added."
          />

        ) : (

          <StatisticsTable

            data={data}

            statKey={statKey}

            statLabel={statLabel}

            statColor={statColor}

          />

        )
      }



    </Card>

  );

};