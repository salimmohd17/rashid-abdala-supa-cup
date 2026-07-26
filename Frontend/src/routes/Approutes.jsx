import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "../pages/layouts/PublicLayout";


// Matches Components
import {
  Fixtures,
  Results,
  Teams,
  Players,
  Standings,
  Statistics,
  MatchDetails,
  TeamDetails,
  PlayerDetails,
} from "../Components/matches";


// Public Pages
import Home from "../pages/public/Home/Home";
import Matches from "../pages/public/Matches/Matches";

import News from "../pages/public/News/News";
import { NewsDetails } from "../Components/news/NewsDetails";

import Gallery from "../pages/public/Gallery/Gallery";

import {
  Honors,
  ChampionProfile,
  FairPlayProfile,
  TeamOfTournamentProfile,
  Final,
} from  "../pages/public/Honors"

import Sponsors from "../pages/public/Sponsors/Sponsors";
import About from "../pages/public/About/About";
import Contact from "../pages/public/Contact/Contact";



const AppRoutes = () => {

  return (

    <Routes>


      <Route element={<PublicLayout />}>


        {/* Home */}

        <Route
          index
          element={<Home />}
        />



        {/* ================= MATCHES ================= */}


        <Route path="matches"
        element={<Matches/>}
        >


          <Route
            index
            element={
              <Navigate 
                to="fixtures" 
                replace 
              />
            }
          />


          <Route
            path="fixtures"
            element={<Fixtures />}
          />


          <Route
            path="results"
            element={<Results />}
          />


          <Route
            path="teams"
            element={<Teams />}
          />


          <Route
            path="teams/:id"
            element={<TeamDetails />}
          />


          <Route
            path="players"
            element={<Players />}
          />


          <Route
            path="players/:id"
            element={<PlayerDetails />}
          />


          <Route
            path="standings"
            element={<Standings />}
          />


          <Route
            path="statistics"
            element={<Statistics />}
          />


          <Route
            path=":id"
            element={<MatchDetails />}
          />


        </Route>





        {/* ================= NEWS ================= */}


        <Route path="news">


          <Route
            index
            element={<News />}
          />


          <Route
            path=":slug"
            element={<NewsDetails />}
          />


        </Route>





        {/* ================= GALLERY ================= */}


        <Route
          path="gallery"
          element={<Gallery />}
        />





        {/* ================= HONORS ================= */}


        <Route path="honors">


          <Route
            index
            element={<Honors />}
          />


          <Route
            path="champions/:id"
            element={<ChampionProfile />}
          />
          <Route
              path="champions/:id/final"
              element={<Final />}
            />


          <Route
            path="fairplay/:id"
            element={<FairPlayProfile />}
          />


          <Route
            path="teamoftournament/:id"
            element={<TeamOfTournamentProfile />}
          />


        </Route>





        {/* ================= OTHER PAGES ================= */}


        <Route
          path="sponsors"
          element={<Sponsors />}
        />


        <Route
          path="about"
          element={<About />}
        />


        <Route
          path="contact"
          element={<Contact />}
        />



      </Route>


    </Routes>

  );

};


export default AppRoutes;