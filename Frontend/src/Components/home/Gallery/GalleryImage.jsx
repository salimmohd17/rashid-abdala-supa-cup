

 export const GalleryImage = ({gallery}) => {
    const {
        image,
        title
    } = gallery
  return (
    <div className="group relative overflow-hidden rounded-2xl">

    <img
        src={image}
        alt={title}
        className="
            h-72
            w-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
        "
    />

    <div
        className="
            absolute
            inset-0
            flex
            items-end
            bg-black/50
            opacity-0
            transition-opacity
            duration-300
            group-hover:opacity-100
        "
    >
        <h3 className="p-6 text-xl font-bold text-white">
            {title}
        </h3>
    </div>

</div>
  )
}

