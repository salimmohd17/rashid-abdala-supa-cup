export const ScoreBadge = ({
  score,
}) => {
  return (
    <div className="text-center">

      <h2 className="text-6xl font-black text-amber-500">
        {score}
      </h2>

      <p className="mt-3 uppercase tracking-[6px] text-slate-500">
        Full Time
      </p>

    </div>
  );
};