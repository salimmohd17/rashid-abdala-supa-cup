import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";

export function Hero() {

  const scrollToContent = () => {
    const section = document.getElementById("about-content");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-slate-900 text-white py-24">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <span className="inline-block bg-amber-500 text-slate-900 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
          About The Tournament
        </span>

        <h1 className="mt-6 text-5xl md:text-6xl font-black">
          Rashid Abdalla
          <span className="block text-amber-400">
            Super Cup
          </span>
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-300 leading-8">
          Discover the history, vision, mission and community impact of the
          Rashid Abdalla Super Cup, a football tournament dedicated to
          developing young talent and promoting unity through sport.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

          {/* Scroll Button */}
          <button
            onClick={scrollToContent}
            className="group flex flex-col items-center text-amber-400 hover:text-white transition"
          >
            <span className="font-semibold">
              Learn More
            </span>

            <FaChevronDown
              className="mt-2 text-2xl animate-bounce"
            />
          </button>

          <Link
  to="/honors"
  className="border border-white hover:bg-white hover:text-slate-900 px-8 py-3 rounded-lg font-semibold transition inline-flex items-center justify-center"
>
  View Honors
</Link>
        </div>

      </div>
    </section>
  );
}