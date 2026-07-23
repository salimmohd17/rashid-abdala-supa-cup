import { AboutStory } from "./sections/AboutStory";
import { CallToAction } from "./sections/CallToAction";
import { Hero } from "./sections/Hero";
import { Legacy } from "./sections/Legacy";
import { MissionVision } from "./sections/MissionVision";
import { Organizers } from "./sections/Organizers";
import { Partners } from "./sections/Partners";
import { TournamentStats } from "./sections/TournamentStats";

 export const About = () => {
  return (
    <>
      <Hero />
      <AboutStory />
      <TournamentStats />
      <MissionVision />
      <Organizers />
      <Legacy />
      <Partners />
      <CallToAction />
    </>
  );
};
