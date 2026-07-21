import { Routes, Route,Navigate } from "react-router-dom";

import PublicLayout from "../pages/layouts/PublicLayout";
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

import Home from "../pages/public/Home/Home";
import Matches from "../pages/public/Matches/Matches";
import News from "../pages/public/News/News";
import Gallery from "../pages/public/Gallery/Gallery";
import Honors from "../pages/public/Honors/Honors";
import Sponsors from "../pages/public/Sponsors/Sponsors";
import About from "../pages/public/About/About";
import Contact from "../pages/public/Contact/Contact";
import { NewsDetails } from "../Components/news/NewsDetails";


const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicLayout />}>

        <Route index element={<Home />} />

        {/* Matches */}

       <Route path="matches" element={<Matches />}>

                  <Route
                    index
                    element={<Navigate to="fixtures" replace />}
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
                element={<PlayerDetails/>}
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

        {/* News */}

        <Route path="news">
          <Route index element={<News />} />
          <Route path=":slug" element={<NewsDetails />} />
        </Route>

        <Route path="gallery" element={<Gallery />} />
        <Route path="honors" element={<Honors />} />
        <Route path="sponsors" element={<Sponsors />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />

      </Route>
    </Routes>
  );
};

export default AppRoutes;