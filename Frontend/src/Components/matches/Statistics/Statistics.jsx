import { SectionHeader } from "../../Shared";

import {
  results,
  standings,
  topScorers,
  topAssists,
  cleanSheets,
  appearances,
} from "../../../data";


import {
  TournamentSummary,
  ChartsSection,
  StatisticsSection,
} from ".";


export const Statistics = () => {


  return (

    <section
      className="
        min-h-screen
        bg-slate-50
        py-12
        md:py-16
      "
    >

      <div
        className="
          mx-auto
          max-w-7xl
          px-6
        "
      >


        <SectionHeader

          title="Tournament Statistics"

          description="
          Complete tournament analytics including
          performance, goals, and player statistics.
          "

        />



        {/* Summary */}


        <TournamentSummary

          results={results}

        />




        {/* Charts */}


        <div className="mt-12">


          <ChartsSection

            results={results}

            standings={standings}

          />


        </div>




        {/* Tables */}


        <div
          className="
            mt-12
            space-y-10
          "
        >



          <StatisticsSection

            title="🏆 Top Goal Scorers"

            data={topScorers}

            statKey="goals"

            statLabel="Goals"

            statColor="text-amber-600"

          />





          <StatisticsSection

            title="🎯 Top Assists"

            data={topAssists}

            statKey="assists"

            statLabel="Assists"

            statColor="text-blue-600"

          />





          <StatisticsSection

            title="🧤 Clean Sheets"

            data={cleanSheets}

            statKey="cleanSheets"

            statLabel="Clean Sheets"

            statColor="text-green-600"

          />





          <StatisticsSection

            title="👟 Most Appearances"

            data={appearances}

            statKey="matches"

            statLabel="Matches"

            statColor="text-purple-600"

          />



        </div>


      </div>


    </section>

  );

};