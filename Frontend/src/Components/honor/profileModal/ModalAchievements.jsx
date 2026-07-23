export const ModalAchievements = ({ profile }) => {
  return (
    <div>

      <h3 className="text-2xl font-black mb-4">
        Achievements
      </h3>

      <div className="space-y-3">

        {profile.achievements?.map((item, index) => (

          <div
            key={index}
            className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-3"
          >
            🏆 {item}
          </div>

        ))}

      </div>

    </div>
  );
};