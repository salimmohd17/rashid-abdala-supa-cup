import { Link } from "react-router-dom";
import { legacy } from "../Data/legacy";

export  function Legacy() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-600 font-semibold text-sm uppercase tracking-wide">
            Our Legacy
          </span>
          <h2 className="text-4xl font-extrabold text-slate-800 mt-5">
            Creating Impact Beyond Football
          </h2>
          <p className="mt-6 text-slate-500 leading-relaxed">
            The Rashid Abdalla Super Cup is more than a football tournament.
            It is a platform that empowers young people, strengthens
            communities, promotes education, and inspires future generations
            through the beautiful game.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {legacy.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-3xl mb-6">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">
                {item.title}
              </h3>
              <p className="text-slate-500 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-slate-800 mb-4">
            Celebrating Our Champions
          </h3>
          <p className="text-slate-500 max-w-2xl mx-auto mb-8">
            Every tournament tells a story of determination, teamwork,
            and unforgettable moments. Explore the champions,
            award winners, and remarkable achievements from previous editions
            of the Rashid Abdalla Super Cup.
          </p>
          <Link
            to="/honors"
            className="inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            View Tournament Honors
            <span>🏆</span>
          </Link>

        </div>
      </div>
    </section>
  );
}