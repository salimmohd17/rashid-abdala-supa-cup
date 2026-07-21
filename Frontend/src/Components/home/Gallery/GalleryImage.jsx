import { motion } from "framer-motion";

export const GalleryImage = ({
  gallery,
  index = 0,
}) => {
  const { image, title } = gallery;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
      }}
      whileHover={{
        y: -8,
      }}
      className="group relative overflow-hidden rounded-2xl shadow-lg"
    >
      {/* Image */}

      <img
        src={image}
        alt={title}
        className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

      {/* Title */}

      <div className="absolute inset-x-0 bottom-0 translate-y-6 p-6 transition duration-300 group-hover:translate-y-0">
        <h3 className="text-xl font-bold text-white">
          {title}
        </h3>
      </div>
    </motion.article>
  );
};