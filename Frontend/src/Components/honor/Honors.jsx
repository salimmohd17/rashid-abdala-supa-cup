import {
  HonorsHero,
  Champions,
  BestPlayer,
  GoldenBoots,
  BestGoalkeeper,
  TeamOfTournament,
  FairPlay,
  HallOfFame,
} from "./sections";

export function Honors() {

  return (

    <main className="bg-slate-50">


      <HonorsHero />



      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-20
          space-y-20
        "
      >


        <Champions />


        <BestPlayer />


        <GoldenBoots />


        <BestGoalkeeper />


        <TeamOfTournament />


        <FairPlay />


        <HallOfFame />


      </div>


    </main>

  );

}