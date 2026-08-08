import {
  AnimatedCard,
  AnimatedImage,
  AnimatedSection,
  SectionHeader,
} from "../../Shared";

import { aboutStory } from "../../../data/about";

export const AboutStory = () => {
  return (
    <section
      id="about-content"
      className="bg-white py-24"
    >
      <div className="container mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Content */}

          <AnimatedSection>

            <div>

              <SectionHeader
                align="left"
                badge={aboutStory.badge}
                title={aboutStory.title}
                subtitle={aboutStory.subtitle}
              />

              <div className="mt-8 space-y-6">

                {aboutStory.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="
                      text-lg
                      leading-8
                      text-slate-600
                    "
                  >
                    {paragraph}
                  </p>
                ))}

              </div>

              {/* Features */}

              <div className="mt-12 grid gap-5 sm:grid-cols-2">

                {aboutStory.features.map((feature, index) => {

                  const Icon = feature.icon;

                  return (

                    <AnimatedCard
                      key={feature.id}
                      delay={index * 0.08}
                    >

                      <div
                        className="
                          flex
                          items-center
                          gap-4
                          rounded-2xl
                          border
                          border-slate-100
                          bg-slate-50
                          p-5
                          transition-all
                          duration-300
                          hover:border-amber-200
                          hover:bg-amber-50
                        "
                      >

                        <div
                          className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            bg-amber-100
                            text-amber-500
                          "
                        >
                          <Icon className="text-xl" />
                        </div>

                        <span className="font-semibold text-slate-800">
                          {feature.title}
                        </span>

                      </div>

                    </AnimatedCard>

                  );

                })}

              </div>

            </div>

          </AnimatedSection>

          {/* Image */}

          <AnimatedImage>

            <div
              className="
                overflow-hidden
                rounded-3xl
                shadow-2xl
                ring-1
                ring-slate-200
              "
            >

              <img
                src={aboutStory.image}
                alt="About Rashid Abdalla Super Cup"
                className="
                  h-[550px]
                  w-full
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-110
                "
              />

            </div>

          </AnimatedImage>

        </div>

      </div>
    </section>
  );
};