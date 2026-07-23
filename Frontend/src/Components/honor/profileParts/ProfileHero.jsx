export const ProfileHero = ({
  image,
  badge,
  title,
  subtitle,
  color = "amber",
}) => {

  return (

    <section className="relative h-[450px]">


      <img
        src={image}
        alt={title}
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
        "
      />


      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/90
          via-black/50
          to-transparent
        "
      />



      <div
        className="
          relative
          max-w-7xl
          mx-auto
          h-full
          flex
          items-end
          px-6
          pb-14
        "
      >


        <div>


          <span
            className={`
              px-5
              py-2
              rounded-full
              text-white
              font-bold
              uppercase
              text-sm
              ${
                color === "green"
                ? "bg-green-600"
                : "bg-amber-500"
              }
            `}
          >
            {badge}
          </span>



          <h1 className="
            mt-6
            text-5xl
            md:text-6xl
            font-black
            text-white
          ">
            {title}
          </h1>



          <p className="
            mt-3
            text-xl
            text-amber-300
          ">
            {subtitle}
          </p>


        </div>


      </div>


    </section>

  );

};