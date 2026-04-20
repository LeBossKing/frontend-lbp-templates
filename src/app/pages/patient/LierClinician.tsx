import { useState } from "react";
import { Link2, Check, AlertCircle, Info, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function LierClinician() {
  const { patient, linkClinician } = useApp();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!code.trim()) {
      setError("Veuillez saisir le code d'invitation.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const ok = linkClinician(code.trim().toUpperCase());
    setLoading(false);
    if (ok) {
      setSuccess(true);
    } else {
      setError("Code invalide ou expiré. Vérifiez et réessayez.");
    }
  };

  return (
    <div className="px-4 py-5">
      <div className="mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Lier un clinicien
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 4 }}>
          Entrez le code d'invitation fourni par votre clinicien pour partager votre suivi.
        </p>
      </div>

      {/* Already linked */}
      {patient.isLinked && !success && (
        <div className="rounded-xl border border-[#DCFCE7] bg-[#DCFCE7] p-4 mb-5 flex gap-3">
          <Check size={18} color="#166534" strokeWidth={2} className="shrink-0 mt-0.5" />
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#166534", lineHeight: "20px" }}>
              Compte actuellement lié
            </div>
            <div style={{ fontSize: 13, color: "#166534", lineHeight: "18px" }}>
              {patient.linkedClinicianName}
            </div>
          </div>
        </div>
      )}

      {success && (
        <div className="rounded-xl border-2 border-[#166534] bg-[#DCFCE7] p-5 mb-6 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-[#166534] flex items-center justify-center mb-3">
            <Check size={24} color="#fff" strokeWidth={2} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#166534", lineHeight: "24px" }}>
            Lien établi avec succès
          </div>
          <div style={{ fontSize: 14, color: "#166534", lineHeight: "20px", marginTop: 4 }}>
            Votre compte est maintenant lié à {patient.linkedClinicianName}.
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-4 mb-5 flex gap-3">
        <Info size={16} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
        <div>
          <p style={{ fontSize: 13, fontWeight: 500, color: "#0B1220", lineHeight: "18px", marginBottom: 4 }}>
            Le code est communiqué par votre clinicien (hors plateforme).
          </p>
          <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>
            Ce code est à usage unique et expire après 24 h. Ne le partagez avec personne d'autre.
          </p>
          <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginTop: 6 }}>
            Code de démonstration : <span style={{ fontFamily: "monospace", color: "#1E40AF" }}>INV-2026-DEMO</span>
          </p>
        </div>
      </div>

      <form onSubmit={handleLink} noValidate>
        {/* Code input */}
        <div className="mb-4">
          <label htmlFor="inv-code" style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px", display: "block", marginBottom: 6 }}>
            Code d'invitation
          </label>
          <input
            id="inv-code"
            type="text"
            value={code}
            onChange={(e) => { setCode(e.target.value.toUpperCase()); setError(""); }}
            placeholder="Ex. : INV-2026-XXXX"
            className="w-full px-3 py-2.5 rounded-lg border bg-white"
            style={{
              fontFamily: "monospace",
              fontSize: 16,
              letterSpacing: "0.08em",
              color: "#0B1220",
              borderColor: error ? "#B91C1C" : "#D7DEE8",
              outline: "none",
            }}
            onFocus={(e) => { e.target.style.borderColor = "#2563EB"; e.target.style.boxShadow = "0 0 0 2px #EEF2FF"; }}
            onBlur={(e) => { e.target.style.borderColor = error ? "#B91C1C" : "#D7DEE8"; e.target.style.boxShadow = "none"; }}
            aria-describedby={error ? "code-error" : "code-hint"}
            aria-invalid={!!error}
            autoCapitalize="characters"
          />
          <div id="code-hint" style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginTop: 4 }}>
            Entrez le code tel qu'il vous a été communiqué.
          </div>
          {error && (
            <div id="code-error" className="flex items-center gap-1.5 mt-2">
              <AlertCircle size={14} color="#B91C1C" strokeWidth={2} />
              <span style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>{error}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2 transition-opacity disabled:opacity-50"
          style={{ background: "#1E40AF", color: "#fff", fontSize: 16, fontWeight: 500, minHeight: 52 }}
        >
          {loading ? (
            <>
              <svg className="animate-spin" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                <path d="M9 2a7 7 0 0 1 7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Validation en cours…
            </>
          ) : (
            <>
              <Link2 size={18} />
              Valider le code
            </>
          )}
        </button>
      </form>

      {/* Privacy note */}
      <div className="mt-5 rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3">
        <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
          Le lien partage uniquement votre PPID avec le clinicien. Aucune donnée d'identité réelle n'est transmise.
        </p>
      </div>
    </div>
  );
}
