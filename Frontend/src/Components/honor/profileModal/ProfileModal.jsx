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
  if (!isOpen || !profile) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-center items-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto"
      >
        <ModalHeader
          profile={profile}
          onClose={onClose}
        />

        <div className="p-8 space-y-10">

          <ModalInfo profile={profile} />

          <ModalStats profile={profile} />

          <ModalBiography profile={profile} />

          <ModalAchievements profile={profile} />

          <ModalFooter onClose={onClose} />

        </div>
      </div>
    </div>
  );
};