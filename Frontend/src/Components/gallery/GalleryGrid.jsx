import { motion } from "framer-motion";
import { FaImages } from "react-icons/fa";

import { GalleryCard } from ".";

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const GalleryGrid = ({
  photos = [],
  onImageClick,
}) => {
  if (!photos.length) {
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
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-100">
          <FaImages className="text-3xl text-amber-500" />
        </div>

        <h3 className="text-2xl font-bold text-slate-900">
          No Photos Available
        </h3>

        <p className="mx-auto mt-4 max-w-md text-slate-500">
          Photos from the tournament will appear here once they have been uploaded.
        </p>
      </motion.div>
    );
  }

  return (
    <>
      {/* Section Heading */}

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">
          Tournament Photos
        </h2>

        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
          {photos.length} Photos
        </span>
      </div>

      {/* Gallery */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {photos.map((photo, index) => (
          <GalleryCard
            key={photo.id}
            gallery={photo}
            index={index}
            onClick={() => onImageClick?.(photo)}
          />
        ))}
      </motion.div>
    </>
  );
};