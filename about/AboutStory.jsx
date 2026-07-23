import { FaCheckCircle } from "react-icons/fa";
export function AboutStory() {
  return (
    <section  id="about-content" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block bg-amber-100 text-amber-600 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="mt-6 text-4xl font-extrabold text-slate-900">
              More Than Football,
              <br />
              A Community Movement
            </h2>
            <p className="mt-6 text-slate-600 leading-8">
              The Rashid Abdalla Super Cup was established to promote football
              talent among young players while bringing communities together
              through healthy competition, teamwork and sportsmanship.
            </p>
            <p className="mt-4 text-slate-600 leading-8">
              Every season, teams from different areas compete not only for the
              championship but also to inspire young athletes, strengthen
              friendships and create opportunities for future football stars.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-10">
              <div className="flex items-center gap-3">
               <FaCheckCircle className="text-amber-500 text-xl" />
                <span>Youth Development</span>
              </div>
              <div className="flex items-center gap-3">
               <FaCheckCircle className="text-amber-500 text-xl" />
                <span>Community Unity</span>
              </div>
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-amber-500 text-xl" />
                <span>Talent Discovery</span>
              </div>
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-amber-500 text-xl" />
                <span>Fair Competition</span>
              </div>
            </div>
          </div>
          <div>
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/images/about-story.jpg"
                alt="Rashid Abdalla Super Cup"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}