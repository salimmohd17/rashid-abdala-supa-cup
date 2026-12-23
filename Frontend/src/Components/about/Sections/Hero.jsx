import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

import {
  AnimatedHeading,
  AnimatedSection,
  Button,
} from "../../Shared";

export const Hero = () => {
  const scrollToContent = () => {
    const section = document.getElementById("about-content");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 py-28 text-white">

      {/* Background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f59e0b25,transparent_45%)]" />

      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative container mx-auto max-w-6xl px-6">

        <AnimatedSection>

          <div className="mx-auto max-w-4xl text-center">

            {/* Badge */}

            <span
              className="
                inline-flex
                items-center
                rounded-full
                border
                border-amber-400/30
                bg-amber-500/15
                px-5
                py-2
                text-xs
                font-bold
                uppercase
                tracking-[0.2em]
                text-amber-400
                backdrop-blur-sm
              "
            >
              About The Tournament
            </span>

            {/* Heading */}

            <AnimatedHeading>

              <h1
                className="
                  mt-8
                  text-3xl
                  font-black
                  leading-tight
                  tracking-tight
                  sm:text-5xl
                  md:text-7xl
                "
              >
                Rashid Abdalla

                <span className="mt-3 block text-amber-400">
                  Super Cup
                </span>

              </h1>

            </AnimatedHeading>

            {/* Description */}

            <p
              className="
                mx-auto
                mt-8
                max-w-3xl
                text-lg
                leading-8
                text-slate-300
              "
            >
              Discover the history, mission, vision and lasting impact of the
              Rashid Abdalla Super Cup — a community football tournament
              dedicated to nurturing talent, promoting unity and inspiring the
              next generation of football stars.
            </p>

            {/* Buttons */}

            <div
              className="
                mt-14
                flex
                flex-col
                items-center
                justify-center
                gap-5
                sm:flex-row
              "
            >

              <Button
                onClick={scrollToContent}
                className="shadow-xl hover:scale-105"
              >
                Learn More

                <FaChevronDown />
              </Button>

              <Link
                to="/honors"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-white/30
                  px-8
                  py-3
                  font-semibold
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:border-white
                  hover:bg-white
                  hover:text-slate-900
                "
              >
                View Honors
              </Link>

            </div>

          </div>

        </AnimatedSection>

      </div>

    </section>
  );
};