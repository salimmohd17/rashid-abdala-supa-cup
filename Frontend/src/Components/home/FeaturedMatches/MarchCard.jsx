import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaFutbol,
  FaArrowRight,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
export const MatchCard = ({ match }) => {
  const {
  homeTeam,
  awayTeam,
  date,
  time,
  venue,
} = match;
const detailClass = "flex items-center gap-2"
const iconClass = "text-amber-500"
const textClass ="text-gray-600"
const centerFlex ="flex items-center justify-center gap-2";
return(
    <div className="rounded-2xl bg-white p-8 text-center space-y-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
        <div className={`${centerFlex} justify-center`}>
            <FaFutbol className={iconClass}/>
            <span className="text-slate-900 text-xl font-bold">{homeTeam}</span>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600">
            VS
          </span>
          <div className={`${centerFlex} mt-6 justify-center`}>
            <FaFutbol className={iconClass}/>
            <span className="text-slate-900 font-bold">{awayTeam}</span>
        </div>
        <div className="space-y-3">
        <div className={detailClass}>
          <FaCalendarAlt className={iconClass} />
              <span className={textClass}>{date}</span>
            </div>
            <div className={detailClass}>
           <FaClock className={iconClass} />
             <span className={textClass} >{time}</span>
               </div>
               <div className={detailClass}>
                     <FaMapMarkerAlt className={iconClass}/>
                       <span className={textClass}>{venue}</span>
                            </div>
                            </div>
            <NavLink
  to={`/matches/${match.id}`}
  className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-3 font-semibold text-white w-full transition-all duration-300 hover:bg-amber-500"
>
          Match Details
             <FaArrowRight />
                  </NavLink>

    </div>

);
}