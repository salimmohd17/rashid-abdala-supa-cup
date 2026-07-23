export const ModalBiography = ({ profile }) => {
  return (
    <div>

      <h3 className="text-2xl font-black mb-4">
        Biography
      </h3>

      <p className="text-slate-600 leading-8">
        {profile.description}
      </p>

    </div>
  );
};