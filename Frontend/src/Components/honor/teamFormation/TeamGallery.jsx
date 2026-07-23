export const TeamGallery = ({ images }) => {

  return (

    <div
      className="
        bg-white
        rounded-3xl
        shadow-lg
        p-8
      "
    >


      <h2
        className="
          text-3xl
          font-black
          mb-8
        "
      >
        Gallery
      </h2>



      <div
        className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-4
        "
      >


        {images?.map((image,index)=>(


          <img

            key={index}

            src={image}

            alt="Tournament moment"

            className="
              rounded-2xl
              h-48
              w-full
              object-cover
            "

          />


        ))}


      </div>


    </div>

  );

};