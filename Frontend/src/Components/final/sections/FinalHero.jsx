import { FaTrophy } from "react-icons/fa";

import {
  AnimatedSection,
} from "../../Shared";

import {
  HeroInfoCard,
  HeroScoreCard,
} from "../cards";

import {
  getHeroInfo,
  getHeroScore,
} from "../../../data/champions/hero";

export const FinalHero = ({ team }) => {

  const heroInfo = getHeroInfo(team);
  const heroScore = getHeroScore(team);

  return (

    <section
      className="
        relative
        overflow-hidden
        rounded-b-[3rem]
        shadow-2xl
      "
    >

      {/* Background */}

      <img
        src={team.coverImage}
        alt={team.team}
        className="
          absolute
          inset-0
          h-full
          w-full
          object-cover
        "
      />

      {/* Overlay */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-slate-950/95
          via-slate-900/85
          to-slate-900/60
        "
      />

      {/* Decorative Glow */}

      <div
        className="
          absolute
          -right-40
          top-20
          h-96
          w-96
          rounded-full
          bg-amber-500/20
          blur-[120px]
        "
      />

      <div
        className="
          absolute
          -left-32
          bottom-0
          h-80
          w-80
          rounded-full
          bg-white/10
          blur-[100px]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-6
          py-24
          md:px-10
        "
      >

        <AnimatedSection>

          {/* Badge */}

          <div
            className="
              inline-flex
              items-center
              gap-3
              rounded-full
              bg-amber-500
              px-6
              py-3
              font-bold
              uppercase
              tracking-wider
              text-white
              shadow-xl
            "
          >

            <FaTrophy />

            Grand Final

          </div>

        </AnimatedSection>

        <AnimatedSection delay={0.10}>

          <h1
            className="
              mt-6
              max-w-4xl
              text-3xl
              font-black
              leading-tight
              text-white
              sm:mt-8
              sm:text-5xl
              md:text-7xl
            "
          >
            {team.coverTitle}
          </h1>

        </AnimatedSection>

        <AnimatedSection delay={0.15}>

          <p
            className="
              mt-5
              text-2xl
              font-bold
              text-amber-400
            "
          >
            {team.slogan}
          </p>

        </AnimatedSection>

        <AnimatedSection delay={0.20}>

          <p
            className="
              mt-8
              max-w-3xl
              text-lg
              leading-9
              text-slate-200
            "
          >
            {team.description}
          </p>

        </AnimatedSection>

        <AnimatedSection delay={0.30}>

          <HeroScoreCard
            {...heroScore}
          />

        </AnimatedSection>

        <AnimatedSection delay={0.40}>

          <div
            className="
              mt-12
              grid
              gap-6
              md:grid-cols-3
            "
          >

            {heroInfo.map((item) => (

              <HeroInfoCard
                key={item.title}
                {...item}
              />

            ))}

          </div>

        </AnimatedSection>

      </div>

    </section>

  );

};