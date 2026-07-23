import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaTimes,
  FaUserCircle,
} from "react-icons/fa";

import { Card, Button } from "../../Shared";

export const ProfileModal = ({
  person,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !person) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-5"
    >
      <Card
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl overflow-hidden rounded-3xl"
      >
        {/* Header */}

        <div className="flex items-center justify-between bg-slate-900 px-8 py-6 text-white">

          <div>

            <h2 className="text-3xl font-black">
              Organizer Profile
            </h2>

            <p className="text-slate-300">
              Rashid Abdalla Super Cup
            </p>

          </div>

          <button
            onClick={onClose}
            className="text-2xl transition hover:text-amber-400"
          >
            <FaTimes />
          </button>

        </div>

        <div className="p-8">

          <div className="flex flex-col items-center">

            {person.photo ? (
              <img
                src={person.photo}
                alt={person.name}
                className="h-36 w-36 rounded-full border-4 border-amber-400 object-cover shadow-lg"
              />
            ) : (
              <div className="flex h-36 w-36 items-center justify-center rounded-full border-4 border-slate-200 bg-slate-100">
                <FaUserCircle className="text-8xl text-slate-400" />
              </div>
            )}

            <h3 className="mt-6 text-3xl font-bold text-slate-900">
              {person.name}
            </h3>

            <p className="mt-2 text-lg font-semibold text-amber-500">
              {person.position}
            </p>

            <p className="mt-6 max-w-2xl text-center leading-8 text-slate-600">
              {person.bio}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
                              {person.phone && (
                <a
                  href={`tel:${person.phone}`}
                  className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 transition hover:bg-green-500 hover:text-white"
                >
                  <FaPhone />
                  <span>{person.phone}</span>
                </a>
              )}

              {person.email && (
                <a
                  href={`mailto:${person.email}`}
                  className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 transition hover:bg-blue-500 hover:text-white"
                >
                  <FaEnvelope />
                  <span>{person.email}</span>
                </a>
              )}

              {person.facebook && (
                <a
                  href={person.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 transition hover:bg-blue-700 hover:text-white"
                >
                  <FaFacebook />
                  <span>Facebook</span>
                </a>
              )}

              {person.instagram && (
                <a
                  href={person.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 transition hover:bg-pink-600 hover:text-white"
                >
                  <FaInstagram />
                  <span>Instagram</span>
                </a>
              )}
            </div>

            <div className="mt-10">
              <Button
                variant="primary"
                onClick={onClose}
              >
                Close Profile
              </Button>
            </div>

          </div>

        </div>

      </Card>

    </div>
  );
};