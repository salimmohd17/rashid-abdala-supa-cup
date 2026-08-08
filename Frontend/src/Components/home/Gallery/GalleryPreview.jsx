import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import { gallery } from "../../../data/gallery";
import { videos } from "../../../data/gallery";

import { GalleryPreviewCard } from "./GalleryPreviewCard";
import { MediaModal } from "../../gallery/MediaModal";
import { SectionHeader } from "../../Shared";

export const GalleryPreview = () => {
  // Selected photo for modal
  const [selectedMedia, setSelectedMedia] = useState(null);

  // Only one video can play
  const [playingVideoId, setPlayingVideoId] = useState(null);

  // Featured photos + featured videos
  const featuredMedia = useMemo(() => {
    return [
      ...gallery
        .filter((photo) => photo.featured)
        .map((photo) => ({
          ...photo,
          type: "photo",
        })),

      ...videos
        .filter((video) => video.featured)
        .map((video) => ({
          ...video,
          type: "video",
        })),
    ]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 6);
  }, []);

  return (
    <motion.section
      className="bg-slate-50 py-16"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-6">

        <SectionHeader
          title="Media Highlights"
          description="Relive the best moments of the Rashid Abdalla Super Cup through featured photos and highlight videos."
        />

        {/* Media Grid */}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {featuredMedia.map((item, index) => (

            <GalleryPreviewCard
              key={`${item.type}-${item.id}`}
              item={item}
              index={index}
              onPhotoClick={(photo) =>
                setSelectedMedia({
                  type: "photo",
                  data: photo,
                })
              }
              playingVideoId={playingVideoId}
              setPlayingVideoId={setPlayingVideoId}
            />

          ))}

        </div>

        {/* Button */}

        <div className="mt-12 flex justify-center">

          <NavLink
            to="/gallery"
            className="group inline-flex items-center gap-2 rounded-xl border border-amber-500 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-500 hover:text-white"
          >
            View Full Gallery

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </NavLink>

        </div>

        {/* Photo Modal */}

        <MediaModal
          isOpen={selectedMedia !== null}
          media={selectedMedia}
          photos={gallery}
          setSelectedMedia={setSelectedMedia}
          onClose={() => setSelectedMedia(null)}
        />

      </div>
    </motion.section>
  );
};

export default GalleryPreview;