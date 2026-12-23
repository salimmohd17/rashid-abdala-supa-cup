import { AboutStory } from "./Sections/AboutStory";
import { CallToAction } from "./Sections/CallToAction";
import { Hero } from "./Sections/Hero";
import { Legacy } from "./Sections/Legacy";
import { MissionVision } from "./Sections/MissionVision";
import { Organizers } from "./Sections/Organizers";
import { Partners } from "./Sections/Partners";
import { TournamentStats } from "./Sections/TournamentStats";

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
