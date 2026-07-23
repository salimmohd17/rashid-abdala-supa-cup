import { useState, useEffect, useRef } from "react";
import {
  FaTrophy,
  FaFutbol,
  FaUsers,
  FaShieldAlt,
  FaCalendarAlt,
  FaFire,
} from "react-icons/fa";

function StatCard({ icon, target, suffix = "", label }) {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          let start = 0;
          const duration = 2000;
          const stepTime = 16;
          const increment = target / (duration / stepTime);

          const timer = setInterval(() => {
            start += increment;

            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);

          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={cardRef}
      className="bg-white rounded-2xl shadow-lg p-8 text-center border border-slate-200 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
    >
      <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto text-2xl mb-5">
        {icon}
      </div>

      <h3 className="text-5xl font-extrabold text-slate-800">
        {count}
        {suffix}
      </h3>

      <p className="mt-3 text-slate-500 font-semibold uppercase tracking-wide">
        {label}
      </p>
    </div>
  );
}

export default function TournamentStats() {
  const stats = [
    {
      icon: <FaCalendarAlt />,
      target: 5,
      label: "Tournament Editions",
    },
    {
      icon: <FaShieldAlt />,
      target: 24,
      suffix: "+",
      label: "Teams Participated",
    },
    {
      icon: <FaUsers />,
      target: 420,
      suffix: "+",
      label: "Players Registered",
    },
    {
      icon: <FaFutbol />,
      target: 286,
      suffix: "+",
      label: "Goals Scored",
    },
    {
      icon: <FaFire />,
      target: 72,
      suffix: "+",
      label: "Matches Played",
    },
    {
      icon: <FaTrophy />,
      target: 5,
      label: "Champions Crowned",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-amber-500 font-semibold uppercase tracking-widest">
            Tournament Statistics
          </span>

          <h2 className="text-4xl font-extrabold text-slate-900 mt-3">
            Rashid Abdalla Super Cup In Numbers
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto mt-4">
            Every edition of the Rashid Abdalla Super Cup has strengthened
            football development, nurtured young talent, and united the
            community through sport.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}