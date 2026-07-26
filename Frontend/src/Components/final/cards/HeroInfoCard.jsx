export const HeroInfoCard = ({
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
        border
        border-white/10
        bg-white/10
        p-5
        backdrop-blur-lg
      "
    >
      <Icon className="text-2xl text-amber-400" />

      <div>

        <p className="text-sm text-slate-400">
          {title}
        </p>

        <p className="font-bold text-white">
          {value}
        </p>

      </div>

    </article>
  );
};