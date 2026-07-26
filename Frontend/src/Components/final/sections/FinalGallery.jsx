import { useState } from "react";
import { FaImages } from "react-icons/fa";

import ImageLightbox from "../../Shared/ImageLightbox";

import { GalleryCard } from "../cards";
import { getGallery } from "../../../data/champions/gallery";

export const FinalGallery = ({ team }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const gallery = getGallery(team);

  if (!gallery.length) return null;

  return (
    <>
      <section className="space-y-10">

        <div className="text-center">

          <span className="font-bold uppercase tracking-[5px] text-amber-500">
            Match Gallery
          </span>

          <h2 className="mt-3 text-4xl font-black text-slate-800">
            Championship Moments
          </h2>

          <p className="mx-auto mt-4 max-w-3xl leading-8 text-slate-500">
            Relive the unforgettable moments from the Rashid Abdalla
            Super Cup Final.
          </p>

        </div>

        <div className="flex justify-center">

          <div
            className="
              flex
              items-center
              gap-3
              rounded-full
              bg-amber-100
              px-6
              py-3
              font-bold
              text-amber-700
            "
          >
            <FaImages />

            {gallery.length} Championship Photos

          </div>

        </div>

        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {gallery.map((photo) => (

            <GalleryCard
              key={photo.id}
              image={photo.image}
              title={photo.title}
              onClick={() => setSelectedImage(photo.image)}
            />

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