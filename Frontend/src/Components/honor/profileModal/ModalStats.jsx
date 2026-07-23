export const ModalStats = ({ profile }) => {
  return (
    <div>

      <h3 className="text-2xl font-black mb-6">
        Tournament Statistics
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

        {profile.stats?.map((stat) => (

          <div
            key={stat.label}
            className="bg-slate-100 rounded-2xl p-5 text-center"
          >
            <h4 className="text-3xl font-black text-amber-500">
              {stat.value}
            </h4>

            <p className="text-slate-500 mt-2">
              {stat.label}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
};