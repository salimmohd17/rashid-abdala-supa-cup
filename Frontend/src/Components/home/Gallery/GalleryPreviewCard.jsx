import { motion } from "framer-motion";
import {
  FaPlay,
  FaEye,
  FaTimes,
} from "react-icons/fa";

export const GalleryPreviewCard = ({
  item,
  index = 0,
  onPhotoClick,
  playingVideoId,
  setPlayingVideoId,
}) => {
  const isPlaying =
    item.type === "video" &&
    playingVideoId === item.id;

  const formattedDate = new Date(item.date).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
    >
      {/* ================= PHOTO ================= */}

      {item.type === "photo" && (
        <div
          onClick={() => onPhotoClick(item)}
          className="relative cursor-pointer overflow-hidden"
        >
          <img
            src={item.image}
            alt={item.title}
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Overlay */}

          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="flex items-center gap-2 rounded-full bg-white px-5 py-2 font-semibold text-slate-900">
              <FaEye />
              View Photo
            </div>
          </div>
        </div>
      )}

      {/* ================= VIDEO ================= */}

      {item.type === "video" && (
        <>
          {!isPlaying ? (
            <div
              onClick={() =>
                setPlayingVideoId(item.id)
              }
              className="relative cursor-pointer overflow-hidden"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Dark Overlay */}

              <div className="absolute inset-0 bg-black/35" />

              {/* Play Button */}

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-full bg-white p-5 transition-transform duration-300 group-hover:scale-110">
                  <FaPlay className="text-xl text-amber-500" />
                </div>
              </div>

              {/* Category */}

              <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                {item.category}
              </span>

              {/* Duration */}

              <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-xs font-semibold text-white">
                {item.duration}
              </span>
            </div>
          ) : (
            <div className="relative">
              <iframe
                className="h-56 w-full"
                src={`${item.url}?autoplay=1`}
                title={item.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              {/* Close Button */}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setPlayingVideoId(null);
                }}
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-600"
              >
                <FaTimes />
              </button>
            </div>
          )}
        </>
      )}

      {/* ================= CONTENT ================= */}

      <div className="space-y-3 p-5">
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
            item.type === "photo"
              ? "bg-amber-100 text-amber-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {item.category}
        </span>

        <h3 className="line-clamp-2 text-lg font-bold text-slate-900">
          {item.title}
        </h3>

        <p className="text-sm text-slate-500">
          {formattedDate}
        </p>
      </div>
    </motion.article>
  );
};