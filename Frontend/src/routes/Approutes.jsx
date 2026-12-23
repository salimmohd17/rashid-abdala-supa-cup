import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { ScrollToTop } from "../Components/layout/Navbars";
import PublicLayout from "../pages/layouts/PublicLayout";

const AdminLayout = lazy(() => import("../pages/layouts/AdminLayout"));
const Login = lazy(() => import("../pages/auth/Login/Login"));

const DashboardOverview = lazy(() => import("../pages/admin/Dashboard/DashboardOverview"));
const AdminMatches = lazy(() => import("../pages/admin/Matches/AdminMatches"));
const AdminTeams = lazy(() => import("../pages/admin/Teams/AdminTeams"));
const AdminStandings = lazy(() => import("../pages/admin/Standings/AdminStandings"));
const AdminHonors = lazy(() => import("../pages/admin/Honors/AdminHonors"));
const AdminNews = lazy(() => import("../pages/admin/News/AdminNews"));
const AdminGallery = lazy(() => import("../pages/admin/Gallery/AdminGallery"));
const AdminLive = lazy(() => import("../pages/admin/Live/AdminLive"));

const Fixtures = lazy(() => import("../Components/matches").then((m) => ({ default: m.Fixtures })));
const Results = lazy(() => import("../Components/matches").then((m) => ({ default: m.Results })));
const Teams = lazy(() => import("../Components/matches").then((m) => ({ default: m.Teams })));
const Players = lazy(() => import("../Components/matches").then((m) => ({ default: m.Players })));
const Standings = lazy(() => import("../Components/matches").then((m) => ({ default: m.Standings })));
const Statistics = lazy(() => import("../Components/matches").then((m) => ({ default: m.Statistics })));
const MatchDetails = lazy(() => import("../Components/matches").then((m) => ({ default: m.MatchDetails })));
const TeamDetails = lazy(() => import("../Components/matches").then((m) => ({ default: m.TeamDetails })));
const PlayerDetails = lazy(() => import("../Components/matches").then((m) => ({ default: m.PlayerDetails })));

const Home = lazy(() => import("../pages/public/Home/Home"));
const Matches = lazy(() => import("../pages/public/Matches/Matches"));
const News = lazy(() => import("../pages/public/News/News"));
const NewsDetails = lazy(() =>
  import("../Components/news/NewsDetails").then((m) => ({ default: m.NewsDetails }))
);
const Gallery = lazy(() => import("../pages/public/Gallery/Gallery"));
const Live = lazy(() => import("../pages/public/Live/Live"));

const Honors = lazy(() => import("../pages/public/Honors").then((m) => ({ default: m.Honors })));
const ChampionProfile = lazy(() => import("../pages/public/Honors").then((m) => ({ default: m.ChampionProfile })));
const FairPlayProfile = lazy(() => import("../pages/public/Honors").then((m) => ({ default: m.FairPlayProfile })));
const TeamOfTournamentProfile = lazy(() => import("../pages/public/Honors").then((m) => ({ default: m.TeamOfTournamentProfile })));
const Final = lazy(() => import("../pages/public/Honors").then((m) => ({ default: m.Final })));

const Sponsors = lazy(() => import("../pages/public/Sponsors/Sponsors"));
const About = lazy(() => import("../pages/public/About/About"));
const Contact = lazy(() => import("../pages/public/Contact/Contact"));

const RouteFallback = () => (
  <div className="min-h-[40vh]" aria-hidden="true" />
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<RouteFallback />}>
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
    </Suspense>
  );
};

export default AppRoutes;