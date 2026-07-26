export const ScoreInfoCard = ({
  title,
  value,
  icon: Icon,
}) => {
  return (
    <article
      className="
        flex
        items-center
        gap-4
        rounded-2xl
        bg-slate-50
        p-5
      "
    >

      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          bg-amber-100
          text-amber-500
        "
      >
        <Icon />
      </div>

      <div>

        <p className="text-sm text-slate-500">
          {title}
        </p>

        <p className="font-bold text-slate-800">
          {value}
        </p>

      </div>

    </article>
  );
};