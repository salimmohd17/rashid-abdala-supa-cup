export const ComparisonRow = ({
  label,
  home,
  away,
}) => {
  const homeValue = Number(home);
  const awayValue = Number(away);

  const total = homeValue + awayValue;

  const homeWidth =
    total > 0 ? `${(homeValue / total) * 100}%` : "50%";

  const awayWidth =
    total > 0 ? `${(awayValue / total) * 100}%` : "50%";

  return (
    <article className="space-y-3">

      <div className="flex items-center justify-between">

        <span className="font-bold text-slate-800">
          {home}
        </span>

        <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </span>

        <span className="font-bold text-slate-800">
          {away}
        </span>

      </div>

      <div className="flex h-3 overflow-hidden rounded-full bg-slate-200">

        <div
          style={{ width: homeWidth }}
          className="bg-amber-500 transition-all duration-500"
        />

        <div
          style={{ width: awayWidth }}
          className="bg-slate-700 transition-all duration-500"
        />

      </div>

    </article>
  );
};