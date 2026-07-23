import { FaTimes } from "react-icons/fa";

export const ModalHeader = ({ profile, onClose }) => {
  return (
    <div className="relative bg-gradient-to-r from-amber-500 to-orange-500 text-white p-10 text-center">

      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/20 hover:bg-red-500 transition flex items-center justify-center"
      >
        <FaTimes />
      </button>

      <img
        src={profile.image}
        alt={profile.name}
        className="w-36 h-36 rounded-full object-cover border-4 border-white mx-auto"
      />

      <h2 className="text-4xl font-black mt-6">
        {profile.name}
      </h2>

      <p className="mt-2 text-white/80">
        {profile.award} • {profile.year}
      </p>

    </div>
  );
};