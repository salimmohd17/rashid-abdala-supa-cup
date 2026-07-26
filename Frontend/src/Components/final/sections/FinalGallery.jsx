import { useState } from "react";
import { FaImages } from "react-icons/fa";

import {
  AnimatedCard,
  AnimatedSection,
  ImageLightbox,
  SectionHeader,
} from "../../Shared";

import { GalleryCard } from "../cards";
import { getGallery } from "../../../data/champions/gallery";

export const FinalGallery = ({ team }) => {

  const [selectedImage, setSelectedImage] = useState(null);

  const gallery = getGallery(team);

  if (!gallery.length) return null;

  return (
    <>

      <section className="py-10">

        <SectionHeader
          badge="Match Gallery"
          title="Championship Moments"
          description="
            Relive the unforgettable moments from the
            Rashid Abdalla Super Cup Final.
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
                border-amber-200
                bg-amber-50
                px-6
                py-3
                font-bold
                text-amber-700
                shadow-sm
              "
            >

              <FaImages className="text-lg" />

              {gallery.length} Championship Photos

            </div>

          </div>

        </AnimatedSection>

        <div
          className="
            grid
            grid-cols-2
            gap-6
            md:grid-cols-3
            lg:grid-cols-4
          "
        >

          {gallery.map((photo, index) => (

            <AnimatedCard
              key={photo.id}
              delay={index * 0.08}
            >

              <GalleryCard
                image={photo.image}
                title={photo.title}
                onClick={() =>
                  setSelectedImage(photo.image)
                }
              />

            </AnimatedCard>

          ))}

        </div>

      </section>

      <ImageLightbox
        image={selectedImage}
        isOpen={Boolean(selectedImage)}
        onClose={() => setSelectedImage(null)}
      />

    </>
  );

};