import { aboutStory } from "../Data/aboutStory";
import { SectionHeader } from "../../Shared";

export const AboutStory = () => {
  return (
    <section
      id="about-content"
      className="bg-white py-24"
    >
      <div className="container mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Content */}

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
                  className="leading-8 text-slate-600"
                >
                  {paragraph}
                </p>
              ))}

            </div>

            {/* Features */}

            <div className="mt-10 grid grid-cols-2 gap-5">

              {aboutStory.features.map((feature) => {

                const Icon = feature.icon;

                return (
                  <div
                    key={feature.id}
                    className="
                      flex
                      items-center
                      gap-3
                      rounded-xl
                      bg-slate-50
                      p-4
                      transition-all
                      duration-300
                      hover:bg-amber-50
                    "
                  >
                    <Icon className="text-lg text-amber-500" />

                    <span className="font-medium text-slate-700">
                      {feature.title}
                    </span>

                  </div>
                );
              })}

            </div>

          </div>

          {/* Image */}

          <div>

            <div
              className="
                overflow-hidden
                rounded-3xl
                shadow-2xl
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
                  duration-500
                  hover:scale-105
                "
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};