import { Outlet, NavLink, useNavigate, useLocation } from "react-router";
import { useState } from "react";
import { Users, Activity, FileText, LogOut, Menu, X, Shield } from "lucide-react";
import { useApp } from "../../context/AppContext";

const navItems = [
  { to: "/admin/cliniciens", icon: Users, label: "Comptes cliniciens" },
  { to: "/admin/sante", icon: Activity, label: "Santé système" },
  { to: "/admin/audit", icon: FileText, label: "Audit viewer" },
];

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const navigate = useNavigate();
  const { logoutAdmin } = useApp();
  const location = useLocation();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/connexion");
    onClose?.();
  };

  return (
    <div className="flex flex-col h-full bg-[#F3F5F8] border-r border-[#D7DEE8]" style={{ width: 240 }}>
      <div className="px-4 py-4 border-b border-[#D7DEE8] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-[#0B1220] flex items-center justify-center">
            <Shield size={14} color="#fff" strokeWidth={1.5} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#0B1220", lineHeight: "20px" }}>LombaSuivi</div>
            <div style={{ fontSize: 11, color: "#445066", lineHeight: "14px" }}>Administration</div>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded hover:bg-[#D7DEE8] transition-colors" aria-label="Fermer le menu">
            <X size={18} color="#445066" />
          </button>
        )}
      </div>

      <div className="px-4 py-3 border-b border-[#D7DEE8]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#0B1220] flex items-center justify-center" style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>
            AD
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#0B1220", lineHeight: "18px" }}>Administrateur</div>
            <div style={{ fontSize: 11, color: "#445066", lineHeight: "14px" }}>Accès total</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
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
            </NavLink>
          );
        })}
      </nav>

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

export function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F3F5F8]">
      <aside className="hidden md:flex shrink-0">
        <SidebarContent />
      </aside>

      {drawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/30" onClick={() => setDrawerOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 flex">
            <SidebarContent onClose={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="md:hidden bg-white border-b border-[#D7DEE8] px-4 py-3 flex items-center gap-3 shrink-0">
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-1.5 rounded-lg hover:bg-[#F3F5F8] transition-colors"
            aria-label="Ouvrir le menu"
          >
            <Menu size={20} color="#0B1220" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#0B1220] flex items-center justify-center">
              <Shield size={13} color="#fff" strokeWidth={1.5} />
            </div>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#0B1220" }}>LombaSuivi Admin</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
