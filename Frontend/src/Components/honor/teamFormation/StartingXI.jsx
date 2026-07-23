export const StartingXI = ({ players }) => {

  return (

    <div
      className="
        bg-white
        rounded-3xl
        shadow-lg
        p-8
      "
    >

      <h2 className="
        text-3xl
        font-black
        mb-8
      ">
        Starting XI
      </h2>



      <div
        className="
          grid
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >

        {players?.map((player)=> (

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
                w-24
                h-24
                rounded-full
                object-cover
                mx-auto
              "

            />



            <h3 className="
              font-black
              mt-4
            ">
              {player.name}
            </h3>



            <p className="text-slate-500">
              {player.position}
            </p>



            <span className="
              inline-block
              mt-3
              bg-amber-500
              text-white
              px-3
              py-1
              rounded-full
            ">
              #{player.number}
            </span>



          </div>

        ))}


      </div>


    </div>

  );

};