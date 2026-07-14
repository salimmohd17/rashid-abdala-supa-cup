export const SponsorCard = ({ sponsor }) => {
  const { name, logo, category, icon: Icon } = sponsor;

  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-amber-300 hover:shadow-2xl">
      
      <div className="flex h-32 items-center justify-center">
        <img
          src={logo}
          alt={name}
          className="h-24 w-auto object-contain grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-900">
        {name}
      </h3>


      <div className="mt-5 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
          <Icon className="text-sm" />
          {category}
        </span>
      </div>
    </article>
  );
};