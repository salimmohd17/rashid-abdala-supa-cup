import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaUserCircle,
} from "react-icons/fa";

import {Modal} from "./Modals";
import { Button } from "../../Shared";

export const ProfileModal = ({
  person,
  isOpen,
  onClose,
}) => {
  if (!person) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Organizer Profile"
      subtitle="Rashid Abdalla Super Cup"
      icon={<FaUserCircle />}
      maxWidth="max-w-3xl"
    >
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
              {person.phone}
            </a>
          )}

          {person.email && (
            <a
              href={`mailto:${person.email}`}
              className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 transition hover:bg-blue-500 hover:text-white"
            >
              <FaEnvelope />
              {person.email}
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
              Facebook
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
              Instagram
            </a>
          )}

        </div>

        <div className="mt-10">
          <Button onClick={onClose}>
            Close Profile
          </Button>
        </div>

      </div>
    </Modal>
  );
}