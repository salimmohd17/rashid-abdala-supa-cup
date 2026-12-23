import { useState } from "react";
import { Navigate, Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  FaChartPie,
  FaFutbol,
  FaUsers,
  FaTable,
  FaNewspaper,
  FaImage,
  FaSignOutAlt,
  FaExternalLinkAlt,
  FaTrophy,
  FaUndo,
  FaBroadcastTower,
  FaBars,
  FaTimes
} from "react-icons/fa";
import { useTournament } from "../../context/TournamentContext";

const AdminLayout = () => {
  const { isAuthenticated, logout, resetAllData, streams = [] } = useTournament();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const liveCount = streams.filter((s) => s.status === "Live").length;
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { label: "Dashboard Overview", path: "/admin", icon: <FaChartPie />, exact: true },
    { label: "Live & Replays", path: "/admin/live", icon: <FaBroadcastTower />, badge: liveCount > 0 ? liveCount : null },
    { label: "Matches & Results", path: "/admin/matches", icon: <FaFutbol /> },
    { label: "Teams & Roster", path: "/admin/teams", icon: <FaUsers /> },
    { label: "Live Standings", path: "/admin/standings", icon: <FaTable /> },
    { label: "Honors & Champions", path: "/admin/honors", icon: <FaTrophy /> },
    { label: "News & Media", path: "/admin/news", icon: <FaNewspaper /> },
    { label: "Gallery Manager", path: "/admin/gallery", icon: <FaImage /> },
  ];

  const getPageTitle = () => {
    if (location.pathname === "/admin") return "Dashboard Overview";
    if (location.pathname.startsWith("/admin/live")) return "Live Broadcasts & Replays";
    if (location.pathname.startsWith("/admin/matches")) return "Match & Score Manager";
    if (location.pathname.startsWith("/admin/teams")) return "Teams & Player Roster";
    if (location.pathname.startsWith("/admin/standings")) return "Group Standings Preview";
    if (location.pathname.startsWith("/admin/honors")) return "Honors & Champions Manager";
    if (location.pathname.startsWith("/admin/news")) return "News Articles Manager";
    if (location.pathname.startsWith("/admin/gallery")) return "Gallery & Media Manager";
    return "Admin Panel";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0 transition-transform duration-300 lg:static lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Logo Brand */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-amber-500 rounded-xl flex items-center justify-center text-slate-950 text-xl font-bold">
                <FaTrophy />
              </div>
              <div>
                <h1 className="font-black text-white text-base leading-none">Supacup</h1>
                <span className="text-xs text-amber-500 font-semibold tracking-wider uppercase">Admin Portal</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              aria-label="Close admin menu"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            >
              <FaTimes />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const isActive = item.exact
                ? location.pathname === item.path
                : location.pathname.startsWith(item.path);

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={resetAllData}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-amber-400 hover:bg-slate-800/40 transition"
            title="Reset mock data to factory defaults"
          >
            <FaUndo /> Reset Demo Data
          </button>

          <NavLink
            to="/"
            target="_blank"
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
          >
            <span>View Website</span>
            <FaExternalLinkAlt className="text-xs" />
          </NavLink>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-500/10 transition"
          >
            <FaSignOutAlt className="text-lg" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-slate-900/60 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open admin menu"
              className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white lg:hidden"
            >
              <FaBars />
            </button>
            <h2 className="truncate text-base sm:text-lg font-bold text-white">{getPageTitle()}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
              <div className="h-9 w-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-amber-400 text-sm">
                AD
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-white leading-none">Tournament Admin</p>
                <p className="text-[10px] text-slate-400 mt-0.5">admin@tournament.com</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Outlet */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
