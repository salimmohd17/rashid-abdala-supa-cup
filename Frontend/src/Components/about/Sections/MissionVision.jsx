import {
  AnimatedCard,
  AnimatedSection,
  Card,
  IconCircle,
  SectionHeader,
} from "../../Shared";

import { missionVision } from "../Data/missionVision";

export const MissionVision = () => {
  const MissionIcon = missionVision.mission.icon;
  const VisionIcon = missionVision.vision.icon;

  return (
    <section className="bg-slate-50 py-24">
      <div className="container mx-auto max-w-7xl px-6">

        <AnimatedSection>

          <SectionHeader
            badge="Our Purpose"
            title="What Drives"
            subtitle="Our Tournament"
            description="Everything we do is guided by our mission, vision and commitment to developing young football talent."
          />

          {/* Mission & Vision */}

          <div className="mt-16 grid gap-8 lg:grid-cols-2">

            <AnimatedCard>

              <Card
                className="
                  group
                  h-full
                  p-10
                  transition-all
                  duration-300
                  hover:border-amber-200
                  hover:shadow-2xl
                "
              >

                <IconCircle
                  className="
                    transition-transform
                    duration-300
                    group-hover:rotate-6
                    group-hover:scale-110
                  "
                >
                  <MissionIcon />
                </IconCircle>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {missionVision.mission.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {missionVision.mission.description}
                </p>

              </Card>

            </AnimatedCard>

            <AnimatedCard delay={0.15}>

              <Card
                className="
                  group
                  h-full
                  p-10
                  transition-all
                  duration-300
                  hover:border-amber-200
                  hover:shadow-2xl
                "
              >

                <IconCircle
                  className="
                    transition-transform
                    duration-300
                    group-hover:rotate-6
                    group-hover:scale-110
                  "
                >
                  <VisionIcon />
                </IconCircle>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {missionVision.vision.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {missionVision.vision.description}
                </p>

              </Card>

            </AnimatedCard>

          </div>

          {/* Core Values */}

          <div className="mt-24">

            <SectionHeader
              title="Our Core Values"
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

              {missionVision.values.map((value, index) => {

                const Icon = value.icon;

                return (

                  <AnimatedCard
                    key={value.id}
                    delay={index * 0.08}
                  >

                    <Card
                      className="
                        group
                        flex
                        h-full
                        flex-col
                        items-center
                        p-8
                        text-center
                        transition-all
                        duration-300
                        hover:border-amber-200
                        hover:shadow-2xl
                      "
                    >

                      <IconCircle
                        className="
                          transition-transform
                          duration-300
                          group-hover:rotate-6
                          group-hover:scale-110
                        "
                      >
                        <Icon />
                      </IconCircle>

                      <h4 className="mt-5 font-semibold text-slate-800">
                        {value.title}
                      </h4>

                    </Card>

                  </AnimatedCard>

                );

              })}

            </div>

          </div>

        </AnimatedSection>

      </div>
    </section>
  );
};