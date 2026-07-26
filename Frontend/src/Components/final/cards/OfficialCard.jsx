export const OfficialCard = ({
  title,
  value,
  icon: Icon,
  color,
}) => {
  return (
    <article
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-8
        text-center
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <div
        className={`
          mx-auto
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-full
          text-4xl
          ${color}
        `}
      >
        <Icon />
      </div>

      <h3 className="mt-6 text-xl font-black text-slate-800">
        {title}
      </h3>

      <p className="mt-2 font-semibold text-slate-600">
        {value}
      </p>

    </article>
  );
};