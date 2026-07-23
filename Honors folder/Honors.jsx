import BestGoalkeeper from "./BestGoalkeeper"
import BestPlayer from "./BestPlayer"
import GoldenBoots from "./GoldenBoots"
import HallOfFame from "./HallOfFame"
import TeamCard from "./Champions"
import Hero from "./Hero";
import TeamOfTournament from "./TeamOfTournament"
import FairPlay from "./FairPlay"


export default function Honors() {
  return (
    <main className="bg-slate-50">
      <Hero />
       <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        <TeamCard/>
        <BestPlayer />
        <GoldenBoots />
        <BestGoalkeeper />
        <TeamOfTournament />
        <FairPlay/>
        <HallOfFame />
    </div>
    </main>
  );
}