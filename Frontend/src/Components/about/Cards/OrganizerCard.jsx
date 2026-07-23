import {
  FaArrowRight,
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaUserCircle,
} from "react-icons/fa";

import {
  Button,
  Card,
} from "../../Shared";

export const OrganizerCard = ({
  organizer,
  onViewProfile,
}) => {
  return (
    <Card
      className="
        overflow-hidden
        p-8
        text-center
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      {/* Photo */}

      <div className="flex justify-center">

        {organizer.photo ? (

          <img
            src={organizer.photo}
            alt={organizer.name}
            className="
              h-32
              w-32
              rounded-full
              border-4
              border-amber-400
              object-cover
              shadow-lg
            "
          />

        ) : (

          <div
            className="
              flex
              h-32
              w-32
              items-center
              justify-center
              rounded-full
              border-4
              border-slate-200
              bg-slate-100
            "
          >
            <FaUserCircle className="text-7xl text-slate-400" />
          </div>

        )}

      </div>

      {/* Name */}

      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {organizer.name}
      </h3>

      <p className="mt-2 font-semibold text-amber-500">
        {organizer.position}
      </p>

      {/* Bio */}

      <p className="mt-6 leading-7 text-slate-600">
        {organizer.bio}
      </p>

      {/* Contacts */}

      <div className="mt-8 flex justify-center gap-4">

        {organizer.phone && (
          <a
            href={`tel:${organizer.phone}`}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-slate-100
              transition-all
              duration-300
              hover:bg-green-500
              hover:text-white
            "
          >
            <FaPhone />
          </a>
        )}

        {organizer.email && (
          <a
            href={`mailto:${organizer.email}`}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-slate-100
              transition-all
              duration-300
              hover:bg-blue-500
              hover:text-white
            "
          >
            <FaEnvelope />
          </a>
        )}

        {organizer.facebook && (
          <a
            href={organizer.facebook}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-slate-100
              transition-all
              duration-300
              hover:bg-blue-700
              hover:text-white
            "
          >
            <FaFacebook />
          </a>
        )}

        {organizer.instagram && (
          <a
            href={organizer.instagram}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-slate-100
              transition-all
              duration-300
              hover:bg-pink-600
              hover:text-white
            "
          >
            <FaInstagram />
          </a>
        )}

      </div>

      {/* Button */}

      <div className="mt-8">

        <Button
          onClick={onViewProfile}
          className="w-full"
        >
          View Profile

          <FaArrowRight />

        </Button>

      </div>

    </Card>
  );
};