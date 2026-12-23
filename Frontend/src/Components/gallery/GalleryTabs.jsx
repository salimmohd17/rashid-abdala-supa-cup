import { motion } from "framer-motion";

import {
  FaImages,
  FaVideo,
} from "react-icons/fa";

export const GalleryTabs = ({
  activeTab,
  onTabChange,
  photoCount,
  videoCount,
}) => {
  const tabs = [
    {
      id: "photos",
      label: "Photos",
      icon: <FaImages />,
      count: photoCount,
    },
    {
      id: "videos",
      label: "Videos",
      icon: <FaVideo />,
      count: videoCount,
    },
  ];

  return (
    <section className="mb-14">

      {/* Heading */}

      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

        <div>

          <h2 className="text-2xl font-bold text-slate-900">
            Browse Gallery
          </h2>

          <p className="mt-1 text-slate-500">
            Explore tournament moments through
            photos and videos.
          </p>

        </div>

        <span className="text-sm font-medium text-slate-500">
          {photoCount + videoCount} Media Items
        </span>

      </div>

      {/* Tabs */}

      <motion.div
        initial={{
          opacity: 0,
          y: 15,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 0.4,
        }}
        className="flex justify-center"
      >

        <div className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm sm:p-2">

          {tabs.map((tab) => {
            const active =
              activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() =>
                  onTabChange(tab.id)
                }
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 sm:gap-3 sm:px-8 sm:py-3 sm:text-base ${
                  active
                    ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                    : "text-slate-600 hover:bg-slate-100 hover:text-amber-500"
                }`}
              >
                {tab.icon}

                <span>{tab.label}</span>

                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    active
                      ? "bg-white/20"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}

        </div>

      </motion.div>

    </section>
  );
};