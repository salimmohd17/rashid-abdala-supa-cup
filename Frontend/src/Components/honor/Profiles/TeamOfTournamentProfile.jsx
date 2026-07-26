import { useParams } from "react-router-dom";

import { teamOfTournament } from "../../../data/honor";

import {
  FaUsers,
  FaShieldAlt,
  FaChalkboardTeacher,
  FaFutbol,
} from "react-icons/fa";

import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import { ProfileHero } from "../profileParts/ProfileHero";
import { BackButton } from "../profileParts/BackButton";
import { ProfileInfoCard } from "../profileParts/ProfileInfoCard";
import { ProfileStatCard } from "../profileParts/ProfileStatCard";

import { FormationCard } from "../teamFormation/FormationCard";
import { StartingXI } from "../teamFormation/StartingXI";
import { Bench } from "../teamFormation/Bench";
import { TeamGallery } from "../teamFormation/TeamGallery";

export const TeamOfTournamentProfile = () => {

  const { id } = useParams();

  const team = teamOfTournament.find(
    (item) => item.id === Number(id)
  );

  if (!team) {

    return (

      <div
        className="
          flex
          min-h-screen
          items-center
          justify-center
          text-3xl
          font-black
        "
      >

        Team Not Found

      </div>

    );

  }

  return (

    <main className="min-h-screen bg-slate-50">

      <ProfileHero
        image={team.coverImage || team.image}
        badge={`${team.year} Team of the Tournament`}
        title={team.name}
        subtitle={team.subtitle}
      />

      <section
        className="
          mx-auto
          max-w-7xl
          px-6
          py-16
        "
      >

        <AnimatedSection>

          <BackButton />

        </AnimatedSection>

        <div
          className="
            mt-10
            grid
            gap-10
            lg:grid-cols-3
          "
        >

          {/* Profile Card */}

          <AnimatedCard delay={0.15}>

            <aside
              className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-xl
              "
            >

              <div
                className="
                  h-28
                  bg-gradient-to-r
                  from-amber-500
                  to-orange-500
                "
              />

              <div className="-mt-16 p-8">

                <div className="flex justify-center">

                  <div
                    className="
                      rounded-full
                      bg-white
                      p-3
                      shadow-xl
                    "
                  >

                    <img
                      src={team.logo || team.image}
                      alt={team.name}
                      className="
                        h-32
                        w-32
                        rounded-full
                        object-cover
                      "
                    />

                  </div>

                </div>

                <h2
                  className="
                    mt-6
                    text-center
                    text-3xl
                    font-black
                    text-slate-900
                  "
                >
                  {team.name}
                </h2>

                <p
                  className="
                    mt-2
                    text-center
                    italic
                    text-amber-500
                  "
                >
                  "{team.slogan}"
                </p>

                <p
                  className="
                    mt-6
                    text-center
                    leading-8
                    text-slate-600
                  "
                >
                  {team.description}
                </p>

              </div>

            </aside>

          </AnimatedCard>

          {/* Right Content */}

          <div
            className="
              space-y-8
              lg:col-span-2
            "
          >
                        {/* Team Information */}

            <AnimatedCard delay={0.25}>

              <section
                className="
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-xl
                "
              >

                <h2
                  className="
                    mb-8
                    text-3xl
                    font-black
                    text-slate-900
                  "
                >
                  Team Information
                </h2>

                <div
                  className="
                    grid
                    gap-6
                    md:grid-cols-2
                  "
                >

                  <ProfileInfoCard
                    icon={<FaShieldAlt />}
                    title="Formation"
                    value={team.formation}
                  />

                  <ProfileInfoCard
                    icon={<FaUsers />}
                    title="Players"
                    value={team.players}
                  />

                  <ProfileInfoCard
                    icon={<FaFutbol />}
                    title="Clubs"
                    value={team.clubs}
                  />

                  <ProfileInfoCard
                    icon={<FaChalkboardTeacher />}
                    title="Coach"
                    value={team.coach}
                  />

                </div>

              </section>

            </AnimatedCard>

            {/* Tournament Statistics */}

            <AnimatedCard delay={0.35}>

              <section
                className="
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-xl
                "
              >

                <h2
                  className="
                    mb-8
                    text-3xl
                    font-black
                    text-slate-900
                  "
                >
                  Tournament Statistics
                </h2>

                <div
                  className="
                    grid
                    gap-6
                    sm:grid-cols-2
                    xl:grid-cols-4
                  "
                >

                  {team.stats?.map((stat) => (

                    <ProfileStatCard
                      key={stat.label}
                      value={stat.value}
                      label={stat.label}
                    />

                  ))}

                </div>

              </section>

            </AnimatedCard>
                        {/* Formation */}

            <AnimatedCard delay={0.45}>

              <FormationCard
                formation={team.formation}
              />

            </AnimatedCard>

            {/* Starting XI */}

            <AnimatedCard delay={0.55}>

              <StartingXI
                players={team.startingXI}
              />

            </AnimatedCard>

            {/* Bench */}

            <AnimatedCard delay={0.65}>

              <Bench
                players={team.bench}
              />

            </AnimatedCard>

            {/* Gallery */}

            <AnimatedCard delay={0.75}>

              <TeamGallery
                images={team.gallery}
              />

            </AnimatedCard>

          </div>

        </div>

      </section>

    </main>

  );

};