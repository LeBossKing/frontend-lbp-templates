import { Outlet, NavLink, useNavigate, useLocation } from "react-router";
import { useState } from "react";
import {
  Users,
  Bell,
  Download,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { useApp } from "../../context/AppContext";

const navItems = [
  { to: "/clinicien/patients", icon: Users, label: "Patients (PPID)" },
  { to: "/clinicien/alertes", icon: Bell, label: "Alertes" },
  { to: "/clinicien/exports", icon: Download, label: "Exports" },
  { to: "/clinicien/parametres", icon: Settings, label: "Paramètres" },
];

function SidebarContent({
  onClose,
  unreadCount,
}: {
  onClose?: () => void;
  unreadCount: number;
}) {
  const navigate = useNavigate();
  const { logoutClinician, clinician } = useApp();
  const location = useLocation();

  const handleLogout = () => {
    logoutClinician();
    navigate("/clinicien/connexion");
    onClose?.();
  };

  return (
    <div className="flex flex-col h-full bg-[#F3F5F8] border-r border-[#D7DEE8]" style={{ width: 240 }}>
      {/* Logo */}
      <div className="px-4 py-4 border-b border-[#D7DEE8] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-[#1E40AF] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1.5L14.5 8L8 14.5M8 1.5L1.5 8L8 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#0B1220", lineHeight: "20px" }}>LombaSuivi</div>
            <div style={{ fontSize: 11, color: "#445066", lineHeight: "14px" }}>Clinicien</div>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded hover:bg-[#D7DEE8] transition-colors" aria-label="Fermer le menu">
            <X size={18} color="#445066" />
          </button>
        )}
      </div>

      {/* Clinician info */}
      <div className="px-4 py-3 border-b border-[#D7DEE8]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#EEF2FF] flex items-center justify-center" style={{ fontSize: 13, fontWeight: 600, color: "#1E40AF" }}>
            {clinician.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#0B1220", lineHeight: "18px" }}>{clinician.name}</div>
            <div style={{ fontSize: 11, color: "#445066", lineHeight: "14px" }}>Clinicien</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname.startsWith(to) || 
            (to === "/clinicien/patients" && location.pathname.startsWith("/clinicien/patient"));
          return (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              style={{ textDecoration: "none" }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? "bg-[#EEF2FF] text-[#1E40AF]"
                  : "text-[#0B1220] hover:bg-white"
              }`}
            >
              <Icon size={18} strokeWidth={isActive ? 2 : 1.5} color={isActive ? "#1E40AF" : "#445066"} />
              <span style={{ fontSize: 14, fontWeight: isActive ? 500 : 400, color: isActive ? "#1E40AF" : "#0B1220" }}>
                {label}
              </span>
              {label === "Alertes" && unreadCount > 0 && (
                <span
                  className="ml-auto flex items-center justify-center rounded-full"
                  style={{ minWidth: 18, height: 18, background: "#B91C1C", color: "#fff", fontSize: 10, fontWeight: 600, padding: "0 4px" }}
                >
                  {unreadCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-2 py-3 border-t border-[#D7DEE8]">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg w-full transition-colors hover:bg-white"
        >
          <LogOut size={18} color="#445066" strokeWidth={1.5} />
          <span style={{ fontSize: 14, color: "#445066" }}>Déconnexion</span>
        </button>
      </div>
    </div>
  );
}

export function ClinicianLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { clinician } = useApp();
  const unreadCount = clinician.alerts.filter((a) => !a.read).length;

  return (
    <div className="flex h-screen bg-[#F3F5F8]">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex shrink-0">
        <SidebarContent unreadCount={unreadCount} />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/30" onClick={() => setDrawerOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 flex">
            <SidebarContent onClose={() => setDrawerOpen(false)} unreadCount={unreadCount} />
          </div>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile header */}
        <header className="md:hidden bg-white border-b border-[#D7DEE8] px-4 py-3 flex items-center gap-3 shrink-0">
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-1.5 rounded-lg hover:bg-[#F3F5F8] transition-colors"
            aria-label="Ouvrir le menu"
          >
            <Menu size={20} color="#0B1220" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#1E40AF] flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path d="M8 1.5L14.5 8L8 14.5M8 1.5L1.5 8L8 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#0B1220" }}>LombaSuivi</span>
          </div>
          {unreadCount > 0 && (
            <span
              className="ml-auto flex items-center justify-center rounded-full"
              style={{ minWidth: 20, height: 20, background: "#B91C1C", color: "#fff", fontSize: 11, fontWeight: 600, padding: "0 5px" }}
            >
              {unreadCount}
            </span>
          )}
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
