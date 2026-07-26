import {
  Hero,
  Stats,
  FeaturedMatches,
  LatestNews,
  TournamentLegacy,
  GalleryPreview,
  Sponsors,
  CallToAction,
} from "../../../Components/home";

import { AnimatedSection } from "../../../Components/Shared";

const Home = () => {
  return (
    <>
      <Hero />

      <AnimatedSection>
        <Stats />
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <FeaturedMatches />
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <LatestNews />
      </AnimatedSection>

      <AnimatedSection delay={0.3}>
        <TournamentLegacy />
      </AnimatedSection>

      <AnimatedSection delay={0.4}>
        <GalleryPreview />
      </AnimatedSection>

      <AnimatedSection delay={0.5}>
        <Sponsors />
      </AnimatedSection>

      <AnimatedSection delay={0.6}>
        <CallToAction />
      </AnimatedSection>
    </>
  );
};

export default Home;