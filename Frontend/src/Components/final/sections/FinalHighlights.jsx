import { useState } from "react";
import { FaVideo, FaTimes } from "react-icons/fa";

import {
  AnimatedCard,
  AnimatedSection,
  SectionHeader,
} from "../../Shared";

import { HighlightCard } from "../cards";
import { getHighlights } from "../../../data/champions/highlights";

export const FinalHighlights = ({ team }) => {

  const [selectedVideo, setSelectedVideo] = useState(null);

  const highlights = getHighlights(team);

  if (!highlights.length) return null;

  return (
    <>

      <section className="py-10">

        <SectionHeader
          badge="Match Highlights"
          title="Watch the Best Moments"
          description="
            Experience every unforgettable goal, save,
            tackle and celebration from the championship final.
          "
        />

        <AnimatedSection delay={0.10}>

          <div className="mb-10 flex justify-center">

            <div
              className="
                inline-flex
                items-center
                gap-3
                rounded-full
                border
                border-red-200
                bg-red-50
                px-6
                py-3
                font-bold
                text-red-600
                shadow-sm
              "
            >

              <FaVideo />

              {highlights.length} Highlight Videos

            </div>

          </div>

        </AnimatedSection>

        <div
          className="
            grid
            gap-8
            md:grid-cols-2
            lg:grid-cols-3
          "
        >

          {highlights.map((highlight, index) => (

            <AnimatedCard
              key={highlight.id}
              delay={index * 0.08}
            >

              <HighlightCard
                {...highlight}
                onClick={() =>
                  setSelectedVideo(highlight.video)
                }
              />

            </AnimatedCard>

          ))}

        </div>

      </section>

      {selectedVideo && (

        <div
          onClick={() => setSelectedVideo(null)}
          className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/90
            p-6
            backdrop-blur-sm
          "
        >

          <div
            onClick={(e) => e.stopPropagation()}
            className="
              relative
              aspect-video
              w-full
              max-w-6xl
              overflow-hidden
              rounded-3xl
              bg-black
              shadow-2xl
            "
          >

            <button
              onClick={() => setSelectedVideo(null)}
              className="
                absolute
                right-5
                top-5
                z-10
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                bg-white/20
                text-xl
                text-white
                backdrop-blur
                transition
                hover:bg-red-500
              "
            >

              <FaTimes />

            </button>

            <iframe
              src={selectedVideo}
              title="Match Highlight"
              className="h-full w-full"
              allow="autoplay; fullscreen"
              allowFullScreen
            />

          </div>

        </div>

      )}

    </>
  );

};