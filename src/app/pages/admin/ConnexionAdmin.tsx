import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Eye, EyeOff, AlertCircle, ArrowRight, Shield } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function ConnexionAdmin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginAdmin } = useApp();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username || !password) {
      setError("Identifiant ou mot de passe incorrect.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    loginAdmin();
    navigate("/admin/cliniciens");
  };

  return (
    <div className="min-h-screen bg-[#0B1220] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
            <Shield size={20} color="#fff" strokeWidth={1.5} />
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 600, color: "#fff" }}>LombaSuivi</div>
            <div style={{ fontSize: 12, color: "#445066" }}>Console d'administration</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#D7DEE8] p-6 shadow-lg">
          <h1 style={{ fontSize: 18, fontWeight: 600, color: "#0B1220", lineHeight: "26px", marginBottom: 6 }}>
            Connexion administrateur
          </h1>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginBottom: 20 }}>
            Accès réservé aux administrateurs système.
          </p>

          {error && (
            <div className="rounded-lg border border-[#FCA5A5] bg-[#FEE2E2] p-3 mb-4 flex items-start gap-2">
              <AlertCircle size={15} color="#B91C1C" strokeWidth={2} className="shrink-0 mt-0.5" />
              <p style={{ fontSize: 14, color: "#B91C1C", lineHeight: "20px" }}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="admin-username" style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px", display: "block", marginBottom: 6 }}>
                Identifiant
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Identifiant administrateur"
                className="w-full px-3 py-2.5 rounded-lg border bg-white"
                style={{ borderColor: "#D7DEE8", fontSize: 16, color: "#0B1220", outline: "none" }}
                onFocus={(e) => { e.target.style.borderColor = "#2563EB"; e.target.style.boxShadow = "0 0 0 2px #EEF2FF"; }}
                onBlur={(e) => { e.target.style.borderColor = "#D7DEE8"; e.target.style.boxShadow = "none"; }}
              />
            </div>

            <div>
              <label htmlFor="admin-password" style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px", display: "block", marginBottom: 6 }}>
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPw ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mot de passe"
                  className="w-full px-3 py-2.5 rounded-lg border bg-white pr-11"
                  style={{ borderColor: "#D7DEE8", fontSize: 16, color: "#0B1220", outline: "none" }}
                  onFocus={(e) => { e.target.style.borderColor = "#2563EB"; e.target.style.boxShadow = "0 0 0 2px #EEF2FF"; }}
                  onBlur={(e) => { e.target.style.borderColor = "#D7DEE8"; e.target.style.boxShadow = "none"; }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5"
                  aria-label={showPw ? "Masquer" : "Afficher"}
                >
                  {showPw ? <EyeOff size={18} color="#445066" strokeWidth={1.5} /> : <Eye size={18} color="#445066" strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg py-3 flex items-center justify-center gap-2 mt-2"
              style={{ background: loading ? "#93B4EF" : "#1E40AF", color: "#fff", fontSize: 16, fontWeight: 500, minHeight: 48 }}
            >
              {loading ? (
                <>
                  <svg className="animate-spin" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="7" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                    <path d="M9 2a7 7 0 0 1 7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  Connexion en cours…
                </>
              ) : (
                <>Connexion sécurisée <ArrowRight size={18} /></>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
            Patient ?{" "}
            <Link to="/patient/connexion" style={{ color: "#93B4EF", textDecoration: "underline" }}>
              Espace patient
            </Link>
            {" · "}
            <Link to="/clinicien/connexion" style={{ color: "#93B4EF", textDecoration: "underline" }}>
              Espace clinicien
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
