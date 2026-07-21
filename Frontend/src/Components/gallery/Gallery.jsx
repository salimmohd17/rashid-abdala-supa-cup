import { useState } from "react";
import { motion } from "framer-motion";

import { gallery, videos } from "../../data";

import {
  GalleryTabs,
  GalleryGrid,
  VideoGrid,
  MediaModal,
} from ".";

import { PageHero } from "../Shared";

export const Gallery = () => {
  const [activeTab, setActiveTab] = useState("photos");

  const [selectedMedia, setSelectedMedia] = useState(null);

  return (
    <main className="bg-slate-50">

      {/* Hero */}

      <PageHero
        badge="Tournament Memories"
        title="Gallery"
        description="Relive every unforgettable moment from the Rashid Abdalla Supacup through stunning photos, match highlights and exclusive behind-the-scenes coverage."
        backgroundImage="/images/heroes/gallery.jpg"
      />

      {/* Content */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <GalleryTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          photoCount={gallery.length}
          videoCount={videos.length}
        />

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "photos" ? (
            <GalleryGrid
              photos={gallery}
              onImageClick={(photo) =>
                setSelectedMedia({
                  type: "photo",
                  data: photo,
                })
              }
            />
          ) : (
            <VideoGrid
              videos={videos}
              onVideoClick={(video) =>
                setSelectedMedia({
                  type: "video",
                  data: video,
                })
              }
            />
          )}
        </motion.div>

        <MediaModal
          isOpen={selectedMedia !== null}
          media={selectedMedia}
          photos={gallery}
          setSelectedMedia={setSelectedMedia}
          onClose={() => setSelectedMedia(null)}
        />

      </section>

    </main>
  );
};

export default Gallery;