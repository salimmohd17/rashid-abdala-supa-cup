export const Bench = ({ players }) => {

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
        Bench
      </h2>




      <div
        className="
          grid
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >


        {players?.map((player) => (

          <div
            key={player.number}
            className="
              border
              rounded-2xl
              p-5
              text-center
            "
          >


            <img

              src={player.image}

              alt={player.name}

              className="
                w-20
                h-20
                rounded-full
                object-cover
                mx-auto
              "

            />



            <h3
              className="
                font-bold
                mt-3
              "
            >
              {player.name}
            </h3>



            <p className="text-slate-500">
              {player.position}
            </p>



          </div>


        ))}


      </div>


    </div>

  );

};