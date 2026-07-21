import { Card } from "../../../Shared";

import {
  GoalsChart,
  TeamPerformanceChart,
} from ".";


export const ChartsSection = ({
  results,
  standings,
}) => {


  return (

    <div className="space-y-10">
        <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
                Performance Analytics
            </h2>

            <p className="mt-2 text-slate-600">
                Visual comparison of goals scored and overall team performance.
            </p>
            </div>


      <Card>

        <div className="p-6">

          <h3 className="mb-6 text-xl font-bold">

            Goals By Team

          </h3>


          <GoalsChart
            results={results}
          />


        </div>

      </Card>



      <Card>

        <div className="p-6">


          <h3 className="mb-6 text-xl font-bold">

            Team Performance

          </h3>


          <TeamPerformanceChart
            standings={standings}
          />


        </div>


      </Card>


    </div>

  );

};