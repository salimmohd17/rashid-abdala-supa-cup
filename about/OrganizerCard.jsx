import {
  FaUserCircle,
  FaPhone,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaArrowRight,
} from "react-icons/fa";

export function OrganizerCard({ organizer, onViewProfile }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      
      {/* Profile Image */}
      <div className="pt-8 flex justify-center">
        {organizer.photo ? (
          <img
            src={organizer.photo}
            alt={organizer.name}
            className="w-32 h-32 rounded-full object-cover border-4 border-amber-400 shadow-md"
          />
        ) : (
          <div className="w-32 h-32 rounded-full bg-slate-100 flex items-center justify-center text-7xl text-slate-400 border-4 border-slate-200">
            <FaUserCircle />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="text-center px-6 py-6">
        <h3 className="text-2xl font-bold text-slate-800">
          {organizer.name}
        </h3>

        <p className="text-amber-500 font-semibold mt-2">
          {organizer.position}
        </p>

        <p className="text-slate-500 text-sm leading-relaxed mt-4">
          {organizer.bio}
        </p>

        {/* Contact Icons */}
        <div className="flex justify-center gap-5 mt-6 text-xl">
          {organizer.phone && (
            <a
              href={`tel:${organizer.phone}`}
              title="Call"
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-green-500 hover:text-white transition flex items-center justify-center"
            >
              <FaPhone />
            </a>
          )}

          {organizer.email && (
            <a
              href={`mailto:${organizer.email}`}
              title="Email"
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-blue-500 hover:text-white transition flex items-center justify-center"
            >
              <FaEnvelope />
            </a>
          )}

          {organizer.facebook && (
            <a
              href={organizer.facebook}
              target="_blank"
              rel="noopener noreferrer"
              title="Facebook"
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-blue-700 hover:text-white transition flex items-center justify-center"
            >
              <FaFacebook />
            </a>
          )}

          {organizer.instagram && (
            <a
              href={organizer.instagram}
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-pink-600 hover:text-white transition flex items-center justify-center"
            >
              <FaInstagram />
            </a>
          )}
        </div>

        {/* View Profile Button */}
        <button
          type="button"
          onClick={onViewProfile}
          className="mt-8 w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300"
        >
          View Profile
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}