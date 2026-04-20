import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Eye, EyeOff, Copy, Check, AlertCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { useApp } from "../../context/AppContext";

type Step = "form" | "ppid";

function generatePPID() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const seg = (n: number) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `LBP-${seg(4)}-${seg(4)}`;
}

export function CreerCompte() {
  const [step, setStep] = useState<Step>("form");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [ppid] = useState(generatePPID);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const { loginPatient } = useApp();

  const validate = () => {
    const e: typeof errors = {};
    if (!username.trim() || username.length < 4) e.username = "Identifiant trop court (min. 4 caractères).";
    if (!password || password.length < 8) e.password = "Mot de passe trop court (min. 8 caractères).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setStep("ppid");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(ppid).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContinue = () => {
    loginPatient(username);
    navigate("/patient/consentement");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top bar */}
      <header className="px-4 py-4 border-b border-[#D7DEE8] flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-[#1E40AF] flex items-center justify-center">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.5L14.5 8L8 14.5M8 1.5L1.5 8L8 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 16, fontWeight: 600, color: "#0B1220" }}>LombaSuivi</span>
      </header>

      <div className="flex-1 px-4 py-6 max-w-sm mx-auto w-full">
        {step === "form" ? (
          <>
            <div className="mb-6">
              <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px", marginBottom: 8 }}>
                Créer un compte
              </h1>
              <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
                Votre compte est pseudonyme. Aucun e-mail n'est associé à ce compte.
              </p>
            </div>

            {/* Privacy notice */}
            <div className="rounded-xl border border-[#D7DEE8] bg-[#EEF2FF] p-3 mb-6 flex gap-3">
              <ShieldCheck size={18} color="#1E40AF" strokeWidth={1.5} className="shrink-0 mt-0.5" />
              <p style={{ fontSize: 13, color: "#1E40AF", lineHeight: "18px" }}>
                Votre identité réelle n'est jamais stockée. Un identifiant pseudonyme (PPID) sera généré à la création.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Username */}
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
                  placeholder="Choisissez un identifiant"
                  className="w-full px-3 py-2.5 rounded-lg border bg-white transition-colors"
                  style={{
                    borderColor: errors.username ? "#B91C1C" : "#D7DEE8",
                    fontSize: 16,
                    color: "#0B1220",
                    outline: "none",
                  }}
                  onFocus={(e) => { e.target.style.borderColor = "#2563EB"; e.target.style.boxShadow = "0 0 0 2px #EEF2FF"; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.username ? "#B91C1C" : "#D7DEE8"; e.target.style.boxShadow = "none"; }}
                  aria-describedby={errors.username ? "username-error" : undefined}
                  aria-invalid={!!errors.username}
                />
                {errors.username && (
                  <div id="username-error" className="flex items-center gap-1.5 mt-1.5">
                    <AlertCircle size={13} color="#B91C1C" strokeWidth={2} />
                    <span style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>{errors.username}</span>
                  </div>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px", display: "block", marginBottom: 6 }}>
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPw ? "text" : "password"}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 caractères"
                    className="w-full px-3 py-2.5 rounded-lg border bg-white transition-colors pr-11"
                    style={{
                      borderColor: errors.password ? "#B91C1C" : "#D7DEE8",
                      fontSize: 16,
                      color: "#0B1220",
                      outline: "none",
                    }}
                    onFocus={(e) => { e.target.style.borderColor = "#2563EB"; e.target.style.boxShadow = "0 0 0 2px #EEF2FF"; }}
                    onBlur={(e) => { e.target.style.borderColor = errors.password ? "#B91C1C" : "#D7DEE8"; e.target.style.boxShadow = "none"; }}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    aria-invalid={!!errors.password}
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
                {errors.password && (
                  <div id="password-error" className="flex items-center gap-1.5 mt-1.5">
                    <AlertCircle size={13} color="#B91C1C" strokeWidth={2} />
                    <span style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>{errors.password}</span>
                  </div>
                )}
              </div>

              {/* MVP recovery warning */}
              <div className="rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3">
                <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>
                  <strong style={{ color: "#0B1220" }}>Important :</strong> dans le MVP, il n'y a pas de réinitialisation par e-mail. Notez votre identifiant et mot de passe dans un endroit sécurisé.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg py-3 flex items-center justify-center gap-2 transition-opacity"
                style={{
                  background: loading ? "#93B4EF" : "#1E40AF",
                  color: "#fff",
                  opacity: loading ? 0.85 : 1,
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
                    Création en cours…
                  </>
                ) : (
                  <>Créer mon compte <ArrowRight size={18} /></>
                )}
              </button>
            </form>

            <p className="mt-6 text-center" style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
              Déjà un compte ?{" "}
              <Link to="/patient/connexion" style={{ color: "#1E40AF", fontWeight: 500, textDecoration: "underline" }}>
                Se connecter
              </Link>
            </p>
          </>
        ) : (
          /* PPID Reveal */
          <>
            <div className="mb-6">
              <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center mb-4">
                <Check size={24} color="#166534" strokeWidth={2} />
              </div>
              <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px", marginBottom: 8 }}>
                Compte créé avec succès
              </h1>
              <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
                Votre identifiant pseudonyme (PPID) a été généré. Conservez-le impérativement.
              </p>
            </div>

            {/* PPID Card */}
            <div className="rounded-xl border-2 border-[#1E40AF] bg-[#EEF2FF] p-5 mb-4">
              <div style={{ fontSize: 12, color: "#1E40AF", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
                Votre PPID
              </div>
              <div
                className="flex items-center justify-between gap-4"
                style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 600, color: "#0B1220", letterSpacing: "0.1em" }}
              >
                <span>{ppid}</span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors shrink-0"
                  style={{
                    background: copied ? "#DCFCE7" : "#1E40AF",
                    color: copied ? "#166534" : "#fff",
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                  aria-label="Copier le PPID"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copié" : "Copier"}
                </button>
              </div>
            </div>

            {/* Warning */}
            <div className="rounded-lg border border-[#D7DEE8] bg-[#FEF3C7] p-3 mb-6">
              <div className="flex gap-2">
                <AlertCircle size={16} color="#B45309" strokeWidth={1.5} className="shrink-0 mt-0.5" />
                <div>
                  <p style={{ fontSize: 13, color: "#B45309", lineHeight: "18px", fontWeight: 500 }}>
                    Identifiant pseudonyme. Conservez-le : aucune récupération par e-mail dans le MVP.
                  </p>
                  <p style={{ fontSize: 13, color: "#B45309", lineHeight: "18px", marginTop: 4 }}>
                    Si vous perdez l'accès à votre compte, vous devrez créer un nouveau compte avec un nouveau PPID.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="w-full rounded-lg py-3 flex items-center justify-center gap-2"
              style={{ background: "#1E40AF", color: "#fff", fontSize: 16, fontWeight: 500, minHeight: 48 }}
            >
              Continuer vers le consentement <ArrowRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Role selector footer */}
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
