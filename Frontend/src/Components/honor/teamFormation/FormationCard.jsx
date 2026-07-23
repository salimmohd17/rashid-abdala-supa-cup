export const FormationCard = ({ formation }) => {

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
        Tactical Formation
      </h2>



      <div className="flex justify-center">


        <div
          className="
            bg-amber-500
            text-white
            px-12
            py-8
            rounded-3xl
            text-center
          "
        >

          <p className="text-white/70">
            Formation
          </p>


          <h3 className="
            text-5xl
            font-black
            mt-2
          ">
            {formation}
          </h3>


        </div>


      </div>


    </div>

  );

};