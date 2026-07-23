import { partners } from "../Data/partners";

export function Partners() {
  // Duplicate the array for infinite scrolling
  const sliderPartners = [...partners, ...partners];

  return (
    <section className="bg-white py-20 border-y border-slate-200 overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-600 text-sm font-semibold uppercase tracking-wide">
            Partners & Sponsors
          </span>

          <h2 className="text-4xl font-extrabold text-slate-800 mt-5">
            Proudly Supported By
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-slate-500 leading-relaxed">
            The Rashid Abdalla Super Cup is proudly supported by organizations,
            companies and community partners who share our vision of developing
            football talent and empowering young people through sport.
          </p>
        </div>

        {/* Sliding Partners */}
        <div className="relative overflow-hidden">

          <div className="flex gap-12 w-max animate-marquee">

            {sliderPartners.map((partner) => (

              <a
                key={`${partner.id}-${Math.random()}`}
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-50 border border-slate-200 rounded-2xl px-8 py-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 min-w-[240px] flex flex-col items-center"
              >

                {/* Logo Placeholder */}
                <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center text-3xl mb-5">
                  🏆
                </div>

                <h3 className="text-lg font-bold text-slate-800 text-center">
                  {partner.name}
                </h3>

                <p className="text-sm text-slate-500 mt-2 text-center">
                  {partner.category}
                </p>

              </a>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}