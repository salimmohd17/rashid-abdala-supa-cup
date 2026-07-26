export const MatchInfoCard = ({
  icon:Icon,
  title,
  value,
  color,
  bg,
}) => {
  return (
    <article
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-7
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <div
        className={`
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          text-2xl
          ${bg}
          ${color}
        `}
      >
       <Icon />
      </div>

      <h3 className="mt-6 font-semibold text-slate-500">
        {title}
      </h3>

      <p className="mt-2 break-words text-xl font-black text-slate-800">
        {value}
      </p>
    </article>
  );
};