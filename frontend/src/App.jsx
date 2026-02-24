import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Builder from "./pages/Builder";
import Run from "./pages/Run";
import Health from "./pages/Health";

export default function App() {
  const navItems = [
    { path: "/", label: "Builder", end: true },
    { path: "/run", label: "Run Pipeline" },
    { path: "/health", label: "System Health" },
  ];

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-cream flex">

        {/* Sidebar */}
        <aside className="w-72 bg-white shadow-xl border-r border-gray-200 p-10">

          <h1 className="text-3xl text-brown mb-14 tracking-wide">
            Workflow Atelier
          </h1>

          <nav className="flex flex-col gap-4">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `relative px-6 py-3 rounded-xl transition-all duration-300
                  ${
                    isActive
                      ? "bg-white text-brown font-semibold shadow-md"
                      : "text-lightbrown hover:bg-cream"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute left-0 top-0 h-full w-1 bg-gold rounded-r-full"></span>
                    )}
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}

          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-16">
          <Routes>
            <Route path="/" element={<Builder />} />
            <Route path="/run" element={<Run />} />
            <Route path="/health" element={<Health />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}