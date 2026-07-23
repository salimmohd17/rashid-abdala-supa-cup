import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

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

      {/* Background Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f59e0b22,transparent_45%)]" />

      <div className="relative container mx-auto max-w-6xl px-6">

        <div className="mx-auto max-w-4xl text-center">

          {/* Badge */}

          <span
            className="
              inline-flex
              items-center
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
            About The Tournament
          </span>

          {/* Heading */}

          <h1
            className="
              mt-8
              text-5xl
              font-black
              leading-tight
              md:text-7xl
            "
          >
            Rashid Abdalla

            <span className="mt-2 block text-amber-400">
              Super Cup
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
            Discover the history, mission, vision and lasting impact of the
            Rashid Abdalla Super Cup — a community football tournament dedicated
            to nurturing talent, promoting unity and inspiring the next
            generation of football stars.
          </p>

          {/* Buttons */}

          <div
            className="
              mt-12
              flex
              flex-col
              items-center
              justify-center
              gap-5
              sm:flex-row
            "
          >
            <button
              onClick={scrollToContent}
              className="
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
                hover:bg-amber-600
                hover:shadow-xl
              "
            >
              Learn More

              <FaChevronDown />
            </button>

            <Link
              to="/honors"
              className="
                inline-flex
                items-center
                rounded-xl
                border
                border-white/30
                px-8
                py-4
                font-semibold
                transition-all
                duration-300
                hover:border-white
                hover:bg-white
                hover:text-slate-900
              "
            >
              View Honors
            </Link>
          </div>

        </div>

      </div>

    </section>
  );
};