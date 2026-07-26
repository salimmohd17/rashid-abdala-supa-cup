import { useEffect } from "react";

import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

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
        backdrop-blur-md
        p-5
      "
    >

      <AnimatedCard>

        <div
          onClick={(e) => e.stopPropagation()}
          className="
            flex
            max-h-[90vh]
            w-full
            max-w-5xl
            flex-col
            overflow-hidden
            rounded-3xl
            border
            border-slate-200
            bg-white
            shadow-2xl
          "
        >

          <ModalHeader
            profile={profile}
            onClose={onClose}
          />

          <div
            className="
              flex-1
              overflow-y-auto
              p-8
            "
          >

            <div className="space-y-10">

              <AnimatedSection delay={0.1}>

                <ModalInfo
                  profile={profile}
                />

              </AnimatedSection>

              <AnimatedSection delay={0.2}>

                <ModalStats
                  profile={profile}
                />

              </AnimatedSection>

              <AnimatedSection delay={0.3}>

                <ModalBiography
                  profile={profile}
                />

              </AnimatedSection>

              <AnimatedSection delay={0.4}>

                <ModalAchievements
                  profile={profile}
                />

              </AnimatedSection>

              <AnimatedSection delay={0.5}>

                <ModalFooter
                  onClose={onClose}
                />

              </AnimatedSection>

            </div>

          </div>

        </div>

      </AnimatedCard>

    </div>

  );

};