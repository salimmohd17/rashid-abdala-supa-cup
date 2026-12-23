import { useEffect, useMemo, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  HiChevronLeft,
  HiChevronRight,
  HiXMark,
} from "react-icons/hi2";

import { parseStreamUrl } from "../../utils/streamUrl";

export const MediaModal = ({
  isOpen,
  media,
  photos,
  setSelectedMedia,
  onClose,
}) => {
  const isPhoto = media?.type === "photo";
  const isVideo = media?.type === "video";

  const currentIndex = useMemo(() => {
    if (!isPhoto || !media) return -1;

    return photos.findIndex(
      (photo) => photo.id === media.data.id
    );
  }, [isPhoto, media, photos]);

  const previousImage = useCallback(() => {
    if (!isPhoto || currentIndex === -1) return;

    const newIndex =
      currentIndex === 0
        ? photos.length - 1
        : currentIndex - 1;

    setSelectedMedia({
      type: "photo",
      data: photos[newIndex],
    });
  }, [
    currentIndex,
    isPhoto,
    photos,
    setSelectedMedia,
  ]);

  const nextImage = useCallback(() => {
    if (!isPhoto || currentIndex === -1) return;

    const newIndex =
      currentIndex === photos.length - 1
        ? 0
        : currentIndex + 1;

    setSelectedMedia({
      type: "photo",
      data: photos[newIndex],
    });
  }, [
    currentIndex,
    isPhoto,
    photos,
    setSelectedMedia,
  ]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();

      if (isPhoto) {
        if (e.key === "ArrowLeft")
          previousImage();

        if (e.key === "ArrowRight")
          nextImage();
      }
    };

    window.addEventListener(
      "keydown",
      handleKey
    );

    return () => {
      document.body.style.overflow = "auto";

      window.removeEventListener(
        "keydown",
        handleKey
      );
    };
  }, [
    isOpen,
    isPhoto,
    previousImage,
    nextImage,
    onClose,
  ]);

  return (
    <AnimatePresence>

      {isOpen && media && (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
            }}
            transition={{
              duration: 0.3,
            }}
            onClick={(e) =>
              e.stopPropagation()
            }
            className="relative w-full max-w-6xl"
          >

            {/* Close */}

            <button
              onClick={onClose}
              className="absolute right-0 top-4 z-30 rounded-full bg-white/90 p-3 shadow-xl transition hover:rotate-90 hover:bg-red-500 hover:text-white"
            >
              <HiXMark size={28} />
            </button>

            {/* Counter */}

            {isPhoto && (
              <div className="absolute left-0 top-4 z-30 rounded-full bg-white/90 px-5 py-2 text-sm font-semibold shadow-lg">
                {currentIndex + 1} / {photos.length}
              </div>
            )}

            {/* Previous */}

            {isPhoto && (
              <button
                onClick={previousImage}
                className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/90 p-3 shadow-lg transition hover:scale-110"
              >
                <HiChevronLeft size={30} />
              </button>
            )}

            {/* Next */}

            {isPhoto && (
              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/90 p-3 shadow-lg transition hover:scale-110"
              >
                <HiChevronRight size={30} />
              </button>
            )}

            <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">

              {/* PHOTO */}

              {isPhoto && (

                <div className="bg-slate-100 p-5">

                  <motion.img
                    key={media.data.id}
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    src={media.data.image}
                    alt={media.data.title}
                    className="mx-auto max-h-[70vh] rounded-2xl object-contain"
                  />

                </div>

              )}

              {/* VIDEO */}

              {isVideo && (

                <div className="aspect-video bg-black">

                  <iframe
                    className="h-full w-full border-0"
                    src={
                      parseStreamUrl(media.data.url || media.data.video, {
                        autoplay: true,
                      }).embedUrl
                    }
                    title={media.data.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                    allowFullScreen
                  />

                </div>

              )}

              {/* Footer */}

              <div className="space-y-3 p-6 text-center">

                <h2 className="text-3xl font-bold text-slate-900">
                  {media.data.title}
                </h2>

                <p className="text-slate-500">
                  {media.data.date}
                </p>

                {media.data.category && (
                  <span className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
                    {media.data.category}
                  </span>
                )}

                {media.data.description && (
                  <p className="mx-auto max-w-2xl text-slate-600">
                    {media.data.description}
                  </p>
                )}

              </div>

            </div>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
};