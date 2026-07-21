import { useState } from "react";
import { motion } from "framer-motion";
import { FaVideo } from "react-icons/fa";

import { VideoCard } from ".";

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const VideoGrid = ({ videos }) => {
  const [playingVideoId, setPlayingVideoId] =
    useState(null);

  if (!videos.length) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center shadow-sm"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
          <FaVideo className="text-3xl text-red-500" />
        </div>

        <h3 className="text-2xl font-bold text-slate-900">
          No Videos Available
        </h3>

        <p className="mx-auto mt-4 max-w-md text-slate-500">
          Match highlights and tournament videos
          will appear here once uploaded.
        </p>
      </motion.div>
    );
  }

  return (
    <>
      {/* Heading */}

      <div className="mb-8 flex items-center justify-between">

        <h2 className="text-2xl font-bold text-slate-900">
          Tournament Videos
        </h2>

        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
          {videos.length} Videos
        </span>

      </div>

      {/* Grid */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3"
      >
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            playing={playingVideoId === video.id}
            onPlay={() =>
              setPlayingVideoId(video.id)
            }
            onClose={() =>
              setPlayingVideoId(null)
            }
          />
        ))}
      </motion.div>
    </>
  );
};