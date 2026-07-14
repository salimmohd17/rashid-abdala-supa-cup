import { FaArrowRight } from "react-icons/fa"
import { GalleryImage } from "."
import { galleryPreview } from "../../../constants"
import { NavLink } from "react-router-dom"


 export const GalleryPreview = () => {
  return (
    <section className="bg-slate-150 py-16"
       aria-labelledby="gallery-heading">

    <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
            <h2 id="gallery-heading"
             className="text-4xl font-bold text-slate-900">
             Gallery
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
           Relive the unforgettable moments from the
            Rashid Abdalla Super Cup.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {galleryPreview.map((gallery) => (
            <GalleryImage
              key={gallery.id}
              gallery={gallery}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <NavLink
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-lg border border-amber-400 px-6 py-3 font-semibold text-amber-500 transition-all duration-300 hover:bg-amber-400 hover:text-white"
          >
            View  Gallery
            <FaArrowRight />
          </NavLink>
        </div>
      
    </div>
    </section>
  )
}

