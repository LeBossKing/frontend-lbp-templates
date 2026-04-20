import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Eye, EyeOff, AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function Connexion() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginPatient } = useApp();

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
    // Demo: any non-empty credentials work
    loginPatient(username);
    navigate("/patient/consentement");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="px-4 py-4 border-b border-[#D7DEE8] flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-[#1E40AF] flex items-center justify-center">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.5L14.5 8L8 14.5M8 1.5L1.5 8L8 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 16, fontWeight: 600, color: "#0B1220" }}>LombaSuivi</span>
      </header>

      <div className="flex-1 px-4 py-8 max-w-sm mx-auto w-full flex flex-col justify-center">
        <div className="mb-8">
          <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px", marginBottom: 8 }}>
            Connexion patient
          </h1>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
            Utilisez votre identifiant et mot de passe. Aucun e-mail requis.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-[#FCA5A5] bg-[#FEE2E2] p-3 mb-4 flex items-start gap-2">
            <AlertCircle size={16} color="#B91C1C" strokeWidth={2} className="shrink-0 mt-0.5" />
            <p style={{ fontSize: 14, color: "#B91C1C", lineHeight: "20px" }}>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="username" style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px", display: "block", marginBottom: 6 }}>
              Identifiant
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Votre identifiant"
              className="w-full px-3 py-2.5 rounded-lg border bg-white transition-colors"
              style={{ borderColor: "#D7DEE8", fontSize: 16, color: "#0B1220", outline: "none" }}
              onFocus={(e) => { e.target.style.borderColor = "#2563EB"; e.target.style.boxShadow = "0 0 0 2px #EEF2FF"; }}
              onBlur={(e) => { e.target.style.borderColor = "#D7DEE8"; e.target.style.boxShadow = "none"; }}
              aria-required="true"
            />
          </div>

          <div>
            <label htmlFor="password" style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px", display: "block", marginBottom: 6 }}>
              Mot de passe
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Votre mot de passe"
                className="w-full px-3 py-2.5 rounded-lg border bg-white transition-colors pr-11"
                style={{ borderColor: "#D7DEE8", fontSize: 16, color: "#0B1220", outline: "none" }}
                onFocus={(e) => { e.target.style.borderColor = "#2563EB"; e.target.style.boxShadow = "0 0 0 2px #EEF2FF"; }}
                onBlur={(e) => { e.target.style.borderColor = "#D7DEE8"; e.target.style.boxShadow = "none"; }}
                aria-required="true"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5"
                aria-label={showPw ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              >
                {showPw ? <EyeOff size={18} color="#445066" strokeWidth={1.5} /> : <Eye size={18} color="#445066" strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg py-3 flex items-center justify-center gap-2 transition-opacity mt-2"
            style={{
              background: loading ? "#93B4EF" : "#1E40AF",
              color: "#fff",
              fontSize: 16,
              fontWeight: 500,
              minHeight: 48,
            }}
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
              <>Se connecter <ArrowRight size={18} /></>
            )}
          </button>
        </form>

        <div className="mt-6 space-y-3">
          <div className="h-px bg-[#D7DEE8]" />
          <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px", textAlign: "center" }}>
            Problème d'accès ?{" "}
            <Link to="/patient/aide" style={{ color: "#1E40AF", fontWeight: 500, textDecoration: "underline" }}>
              Aide / Perte d'accès
            </Link>
          </p>
          <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px", textAlign: "center" }}>
            Pas encore de compte ?{" "}
            <Link to="/patient/creer-compte" style={{ color: "#1E40AF", fontWeight: 500, textDecoration: "underline" }}>
              Créer un compte
            </Link>
          </p>
        </div>

        {/* Privacy note */}
        <div className="mt-6 rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3 flex gap-2">
          <ShieldCheck size={15} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
          <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
            Aucun e-mail n'est demandé. La récupération de compte n'est pas disponible dans le MVP.
          </p>
        </div>
      </div>

      <div className="border-t border-[#D7DEE8] px-4 py-3 bg-[#F3F5F8]">
        <p style={{ fontSize: 12, color: "#445066", textAlign: "center", lineHeight: "16px" }}>
          Clinicien ?{" "}
          <Link to="/clinicien/connexion" style={{ color: "#1E40AF", textDecoration: "underline" }}>
            Espace clinicien
          </Link>
          {" · "}
          <Link to="/admin/connexion" style={{ color: "#1E40AF", textDecoration: "underline" }}>
            Administration
          </Link>
        </p>
      </div>
    </div>
  );
}
