import { Routes, Route, Navigate } from "react-router-dom";

import { ScrollToTop } from "../Components/layout/Navbars";
import PublicLayout from "../pages/layouts/PublicLayout";
import AdminLayout from "../pages/layouts/AdminLayout";

// Auth
import Login from "../pages/auth/Login/Login";

// Admin Subpages
import DashboardOverview from "../pages/admin/Dashboard/DashboardOverview";
import AdminMatches from "../pages/admin/Matches/AdminMatches";
import AdminTeams from "../pages/admin/Teams/AdminTeams";
import AdminStandings from "../pages/admin/Standings/AdminStandings";
import AdminHonors from "../pages/admin/Honors/AdminHonors";
import AdminNews from "../pages/admin/News/AdminNews";
import AdminGallery from "../pages/admin/Gallery/AdminGallery";
import AdminLive from "../pages/admin/Live/AdminLive";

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
import Live from "../pages/public/Live/Live";

import {
  Honors,
  ChampionProfile,
  FairPlayProfile,
  TeamOfTournamentProfile,
  Final,
} from "../pages/public/Honors";

import Sponsors from "../pages/public/Sponsors/Sponsors";
import About from "../pages/public/About/About";
import Contact from "../pages/public/Contact/Contact";

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
      {/* Auth Page */}
      <Route path="login" element={<Login />} />

      {/* Protected Admin Section */}
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<DashboardOverview />} />
        <Route path="matches" element={<AdminMatches />} />
        <Route path="teams" element={<AdminTeams />} />
        <Route path="standings" element={<AdminStandings />} />
        <Route path="honors" element={<AdminHonors />} />
        <Route path="news" element={<AdminNews />} />
        <Route path="gallery" element={<AdminGallery />} />
        <Route path="live" element={<AdminLive />} />
      </Route>

      {/* Public Pages Layout */}
      <Route element={<PublicLayout />}>
        {/* Home */}
        <Route index element={<Home />} />

        {/* ================= MATCHES ================= */}
        <Route path="matches" element={<Matches />}>
          <Route index element={<Navigate to="fixtures" replace />} />
          <Route path="fixtures" element={<Fixtures />} />
          <Route path="results" element={<Results />} />
          <Route path="teams" element={<Teams />} />
          <Route path="teams/:id" element={<TeamDetails />} />
          <Route path="players" element={<Players />} />
          <Route path="players/:id" element={<PlayerDetails />} />
          <Route path="standings" element={<Standings />} />
          <Route path="statistics" element={<Statistics />} />
          <Route path=":id" element={<MatchDetails />} />
        </Route>

        {/* ================= NEWS ================= */}
        <Route path="news">
          <Route index element={<News />} />
          <Route path=":slug" element={<NewsDetails />} />
        </Route>

        {/* ================= LIVE & REPLAYS ================= */}
        <Route path="live" element={<Live />} />

        {/* ================= GALLERY ================= */}
        <Route path="gallery" element={<Gallery />} />

        {/* ================= HONORS ================= */}
        <Route path="honors">
          <Route index element={<Honors />} />
          <Route path="champions/:id" element={<ChampionProfile />} />
          <Route path="champions/:id/final" element={<Final />} />
          <Route path="fairplay/:id" element={<FairPlayProfile />} />
          <Route path="teamoftournament/:id" element={<TeamOfTournamentProfile />} />
        </Route>

        {/* ================= OTHER PAGES ================= */}
        <Route path="sponsors" element={<Sponsors />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;