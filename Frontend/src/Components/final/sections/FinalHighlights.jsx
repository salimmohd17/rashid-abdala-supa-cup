import { useState } from "react";
import { FaVideo } from "react-icons/fa";

import { HighlightCard } from "../cards";
import { getHighlights } from "../../../data/champions/highlights";

export const FinalHighlights = ({ team }) => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const highlights = getHighlights(team);

  if (!highlights.length) return null;

  return (
    <>
      <section className="space-y-10">

        <div className="text-center">

          <span className="font-bold uppercase tracking-[5px] text-amber-500">
            Match Highlights
          </span>

          <h2 className="mt-3 text-4xl font-black text-slate-800">
            Watch the Best Moments
          </h2>

          <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-500">
            Experience every unforgettable goal, save and celebration
            from the championship final.
          </p>

        </div>

        <div className="flex justify-center">

          <div
            className="
              flex
              items-center
              gap-3
              rounded-full
              bg-red-100
              px-6
              py-3
              font-bold
              text-red-600
            "
          >
            <FaVideo />

            {highlights.length} Highlight Videos

          </div>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {highlights.map((highlight) => (

            <HighlightCard
              key={highlight.id}
              {...highlight}
              onClick={() => setSelectedVideo(highlight.video)}
            />

          ))}

        </div>

      </section>

      {selectedVideo && (
        <div
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/80
            p-6
          "
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="aspect-video w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={selectedVideo}
              title="Match Highlight"
              className="h-full w-full rounded-3xl"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
};