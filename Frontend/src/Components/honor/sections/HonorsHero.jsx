import { FaAward, FaChevronDown, FaTrophy } from "react-icons/fa";
import { AnimatedSection } from "../../Shared";

export function HonorsHero() {
  const scrollToContent = () => {
    const section = document.getElementById("champions-section");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-slate-900
        pt-36
        pb-28
        text-white
      "
    >

      {/* Background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f59e0b25,transparent_45%)]" />

      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />

      <AnimatedSection>

        <div
          className="
            relative
            mx-auto
            max-w-5xl
            px-6
            text-center
          "
        >

          {/* Trophy */}

          <div className="mb-8 flex justify-center">

            <div
              className="
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-full
                bg-amber-500/15
                ring-1
                ring-amber-400/30
              "
            >
              <FaTrophy className="text-5xl text-amber-400" />
            </div>

          </div>

          {/* Badge */}

          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-amber-500/15
              px-5
              py-2
              text-xs
              font-bold
              uppercase
              tracking-[0.2em]
              text-amber-400
              ring-1
              ring-amber-400/30
            "
          >
            <FaAward />

            Rashid Abdalla Super Cup
          </span>

          {/* Heading */}

          <h1
            className="
              mt-8
              text-3xl
              font-black
              leading-tight
              sm:text-5xl
              md:text-7xl
            "
          >
            Tournament

            <span className="mt-2 block text-amber-400">
              Honors
            </span>

          </h1>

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
            Celebrating championship victories, legendary performances,
            unforgettable moments, and the football heroes who have shaped
            the proud history of the Rashid Abdalla Super Cup.
          </p>

          {/* Button */}

          <button
            onClick={scrollToContent}
            className="
              mt-12
              inline-flex
              items-center
              gap-3
              rounded-xl
              bg-amber-500
              px-8
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:scale-105
              hover:bg-amber-600
              hover:shadow-xl
            "
          >
            Explore Honors

            <FaChevronDown />
          </button>

        </div>

      </AnimatedSection>

    </section>
  );
}