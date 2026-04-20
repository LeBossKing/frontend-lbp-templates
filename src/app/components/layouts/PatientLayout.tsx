import { Outlet, NavLink, useLocation } from "react-router";
import { Home, Activity, ClipboardList, CheckSquare, User } from "lucide-react";

const tabs = [
  { to: "/patient/accueil", icon: Home, label: "Accueil" },
  { to: "/patient/nrs", icon: Activity, label: "Douleur" },
  { to: "/patient/odi", icon: ClipboardList, label: "ODI" },
  { to: "/patient/adherence", icon: CheckSquare, label: "Adhérence" },
  { to: "/patient/mon-ppid", icon: User, label: "Compte" },
];

export function PatientLayout() {
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen bg-[#F3F5F8]">
      {/* Header */}
      <header className="bg-white border-b border-[#D7DEE8] px-4 py-3 flex items-center gap-2 shrink-0">
        <div className="w-6 h-6 rounded bg-[#1E40AF] flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L13 7L7 13M7 1L1 7L7 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 16, fontWeight: 600, color: "#0B1220" }}>LombaSuivi</span>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-md mx-auto w-full min-h-full">
          <Outlet />
        </div>
      </main>

      {/* Bottom navigation */}
      <nav
        className="bg-white border-t border-[#D7DEE8] shrink-0"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="max-w-md mx-auto flex">
          {tabs.map(({ to, icon: Icon, label }) => {
            const isActive =
              location.pathname === to ||
              (to === "/patient/mon-ppid" &&
                (location.pathname.startsWith("/patient/lier") ||
                  location.pathname.startsWith("/patient/aide")));
            return (
              <NavLink
                key={to}
                to={to}
                className="flex-1 flex flex-col items-center gap-1 py-2 px-1 min-h-[56px] justify-center transition-colors"
                style={{
                  color: isActive ? "#1E40AF" : "#445066",
                  textDecoration: "none",
                }}
              >
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2 : 1.5}
                  color={isActive ? "#1E40AF" : "#445066"}
                />
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: isActive ? 600 : 400,
                    lineHeight: "16px",
                    color: isActive ? "#1E40AF" : "#445066",
                  }}
                >
                  {label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
