import { motion, AnimatePresence } from "framer-motion";

import {
  FaPlay,
  FaTimes,
  FaCalendarAlt,
  FaClock,
  FaFacebook,
  FaYoutube,
} from "react-icons/fa";

import { parseStreamUrl } from "../../utils/streamUrl";

export const VideoCard = ({
  video,
  playing,
  onPlay,
  onClose,
}) => {
  const parsed = parseStreamUrl(video.url || video.video, { autoplay: true });
  const poster = video.thumbnail || parsed.thumbnail || "/images/heroes/gallery.jpg";
  const isFacebook = parsed.platform === "facebook" || video.platform === "facebook";
  const isYouTube = parsed.platform === "youtube" || video.platform === "youtube";

  return (
    <motion.article
      variants={{
        hidden: {
          opacity: 0,
          y: 25,
        },
        visible: {
          opacity: 1,
          y: 0,
        },
      }}
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.3,
      }}
      className="overflow-hidden rounded-3xl bg-white shadow-md"
    >
      <div className="relative aspect-video overflow-hidden bg-black">

        <AnimatePresence mode="wait">

          {!playing ? (
            <motion.div
              key="thumbnail"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={onPlay}
              className="group absolute inset-0 cursor-pointer"
            >
              <img
                src={poster}
                alt={video.title}
                onError={(e) => {
                  e.currentTarget.src = "/images/heroes/gallery.jpg";
                }}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-red-600 shadow-2xl transition duration-300 group-hover:scale-110">

                  <FaPlay className="ml-1 text-3xl" />

                </div>

              </div>

              <span className="absolute bottom-4 right-4 rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                {video.duration}
              </span>

              {video.category && (
                <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  {video.category}
                </span>
              )}

              {(isYouTube || isFacebook) && (
                <span
                  className={`absolute right-4 top-4 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold text-white ${
                    isFacebook ? "bg-blue-600" : "bg-red-600"
                  }`}
                >
                  {isFacebook ? <FaFacebook /> : <FaYoutube />}
                  {isFacebook ? "Facebook" : "YouTube"}
                </span>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="player"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative h-full w-full"
            >
              <button
                onClick={onClose}
                className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-600"
              >
                <FaTimes />
              </button>

              <iframe
                className="h-full w-full border-0"
                src={parsed.embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
              />
            </motion.div>
          )}

        </AnimatePresence>

      </div>

      <div className="space-y-4 p-6">

        <h3 className="line-clamp-2 text-xl font-bold text-slate-900">
          {video.title}
        </h3>

        {video.description && (
          <p className="line-clamp-2 text-sm leading-7 text-slate-600">
            {video.description}
          </p>
        )}

        <div className="flex items-center justify-between text-sm text-slate-500">

          <div className="flex items-center gap-2">
            <FaCalendarAlt className="text-red-500" />
            <span>{video.date}</span>
          </div>

          <div className="flex items-center gap-2">
            <FaClock className="text-red-500" />
            <span>{video.duration}</span>
          </div>

        </div>

      </div>

    </motion.article>
  );
};