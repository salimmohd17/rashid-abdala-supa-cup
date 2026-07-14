import { FaTrophy } from "react-icons/fa";
export const LegacyCard = ({ legacy }) => {
    const {
  year,
  champion,
} = legacy;
return(
    <div className=" h-full rounded-2xl bg-white p-8 text-center space-y-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
    <FaTrophy className="text-3xl text-amber-500" />
</div>
   <div className="mx-auto h-1 w-16 rounded-full bg-amber-400"></div>
     <p className="text-2xl font-bold">{year}</p>
     <p className="text-2xl font-bold">{champion}</p>
     <p className="text-sm uppercase tracking-widest text-amber-500">
  Champion
</p>

    </div>
)
}