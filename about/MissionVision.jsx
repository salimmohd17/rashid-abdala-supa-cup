import {
  FaBullseye,
  FaEye,
  FaHandshake,
  FaUsers,
  FaTrophy,
  FaHeart,
} from "react-icons/fa";
export function MissionVision() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-amber-100 text-amber-600 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
            Our Purpose
          </span>
          <h2 className="mt-5 text-4xl font-extrabold text-slate-900">
            What Drives Our Tournament
          </h2>
          <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
            Everything we do is guided by our mission,
            vision and commitment to youth football.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl shadow-lg p-10">
            <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-6">
              <FaBullseye className="text-3xl text-amber-500"/>
            </div>
            <h3 className="text-2xl font-bold mb-4">
              Our Mission
            </h3>
            <p className="text-slate-600 leading-8">
              To develop football talent, promote discipline,
              strengthen community unity and provide young
              players with opportunities to grow through
              competitive sport.
            </p>
          </div>
          <div className="bg-white rounded-3xl shadow-lg p-10">
            <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-6">
              <FaEye className="text-3xl text-amber-500"/>
            </div>
            <h3 className="text-2xl font-bold mb-4">
              Our Vision
            </h3>
            <p className="text-slate-600 leading-8">
              To become the leading community football
              tournament that inspires young athletes,
              nurtures future stars and strengthens local
              communities through football.
            </p>
          </div>
        </div>
        <div className="mt-20">
          <h3 className="text-center text-3xl font-bold text-slate-900 mb-10">
            Our Core Values
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="bg-white rounded-2xl p-6 text-center shadow">
              <FaHandshake className="mx-auto text-3xl text-amber-500 mb-3"/>
              <p className="font-semibold">Respect</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow">
              <FaUsers className="mx-auto text-3xl text-amber-500 mb-3"/>
              <p className="font-semibold">Teamwork</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow">
              <FaTrophy className="mx-auto text-3xl text-amber-500 mb-3"/>
              <p className="font-semibold">Excellence</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow">
              ⚽
              <p className="font-semibold mt-3">
                Discipline
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow">
              <FaHeart className="mx-auto text-3xl text-amber-500 mb-3"/>
              <p className="font-semibold">Community</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow">
              🌱
              <p className="font-semibold mt-3">
                Opportunity
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}