import { useEffect } from "react";

import {
  ModalHeader,
  ModalInfo,
  ModalStats,
  ModalBiography,
  ModalAchievements,
  ModalFooter,
} from ".";

export const ProfileModal = ({
  profile,
  isOpen,
  onClose,
}) => {

  useEffect(() => {

    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEscape);
    };

  }, [isOpen, onClose]);



  if (!isOpen || !profile) return null;



  return (

    <div
      onClick={onClose}
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/70
        backdrop-blur-sm
        p-4
      "
    >

      <div
        onClick={(e) => e.stopPropagation()}
        className="
          w-full
          max-w-5xl
          max-h-[90vh]
          overflow-y-auto
          rounded-3xl
          bg-white
          shadow-2xl
          animate-in
          fade-in
          zoom-in-95
          duration-300
        "
      >

        <ModalHeader
          profile={profile}
          onClose={onClose}
        />

        <div className="space-y-10 p-8">

          <ModalInfo
            profile={profile}
          />

          <ModalStats
            profile={profile}
          />

          <ModalBiography
            profile={profile}
          />

          <ModalAchievements
            profile={profile}
          />

          <ModalFooter
            onClose={onClose}
          />

        </div>

      </div>

    </div>

  );

};