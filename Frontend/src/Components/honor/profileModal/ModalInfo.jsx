export const ModalInfo = ({ profile }) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">

      <Info title="Club" value={profile.team} />

      <Info title="Position" value={profile.position} />

      <Info title="Age" value={profile.age} />

      <Info title="Nationality" value={profile.nationality} />

    </div>
  );
};

const Info = ({ title, value }) => (
  <div className="border rounded-2xl p-5">
    <p className="text-sm text-slate-500">{title}</p>
    <h3 className="font-bold mt-1">{value}</h3>
  </div>
);