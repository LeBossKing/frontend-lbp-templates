import { useState } from "react";
import { Eye, EyeOff, Check, Shield, Clock, Lock, AlertCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function Parametres() {
  const { clinician } = useApp();
  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handlePwChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!oldPw || !newPw || !confirmPw) {
      setError("Tous les champs sont requis.");
      return;
    }
    if (newPw !== confirmPw) {
      setError("Les nouveaux mots de passe ne correspondent pas.");
      return;
    }
    if (newPw.length < 8) {
      setError("Le nouveau mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    setSaving(true);
    await new Promise((r) => setTimeout(r, 900));
    setSaving(false);
    setSaved(true);
    setOldPw("");
    setNewPw("");
    setConfirmPw("");
    setTimeout(() => setSaved(false), 4000);
  };

  const pwField = (
    id: string,
    label: string,
    value: string,
    setValue: (v: string) => void,
    show: boolean,
    setShow: (v: boolean) => void
  ) => (
    <div>
      <label htmlFor={id} style={{ fontSize: 13, fontWeight: 500, color: "#0B1220", lineHeight: "18px", display: "block", marginBottom: 5 }}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg border bg-white pr-10"
          style={{ borderColor: "#D7DEE8", fontSize: 14, color: "#0B1220", outline: "none" }}
          onFocus={(e) => { e.target.style.borderColor = "#2563EB"; }}
          onBlur={(e) => { e.target.style.borderColor = "#D7DEE8"; }}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2"
          aria-label={show ? "Masquer" : "Afficher"}
        >
          {show ? <EyeOff size={16} color="#445066" /> : <Eye size={16} color="#445066" />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Paramètres
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 2 }}>
          Sécurité du compte et préférences de session.
        </p>
      </div>

      {/* Account info */}
      <div className="bg-white rounded-xl border border-[#D7DEE8] p-5">
        <h2 style={{ fontSize: 15, fontWeight: 600, color: "#0B1220", lineHeight: "20px", marginBottom: 12 }}>
          Informations du compte
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-[#F3F5F8]">
            <div style={{ fontSize: 13, color: "#445066" }}>Nom</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#0B1220" }}>{clinician.name}</div>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-[#F3F5F8]">
            <div style={{ fontSize: 13, color: "#445066" }}>Rôle</div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#1E40AF]" />
              <span style={{ fontSize: 14, fontWeight: 500, color: "#0B1220" }}>Clinicien</span>
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div style={{ fontSize: 13, color: "#445066" }}>Patients liés</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#1E40AF" }}>{clinician.patients.length}</div>
          </div>
        </div>
      </div>

      {/* Password change */}
      <div className="bg-white rounded-xl border border-[#D7DEE8] p-5">
        <div className="flex items-center gap-2 mb-4">
          <Lock size={16} color="#1E40AF" strokeWidth={1.5} />
          <h2 style={{ fontSize: 15, fontWeight: 600, color: "#0B1220", lineHeight: "20px" }}>
            Changer le mot de passe
          </h2>
        </div>

        {error && (
          <div className="rounded-lg border border-[#FCA5A5] bg-[#FEE2E2] p-3 mb-4 flex gap-2">
            <AlertCircle size={14} color="#B91C1C" strokeWidth={2} className="shrink-0 mt-0.5" />
            <span style={{ fontSize: 13, color: "#B91C1C" }}>{error}</span>
          </div>
        )}

        {saved && (
          <div className="rounded-lg border border-[#A7F3D0] bg-[#DCFCE7] p-3 mb-4 flex gap-2">
            <Check size={14} color="#166534" strokeWidth={2} className="shrink-0 mt-0.5" />
            <span style={{ fontSize: 13, color: "#166534", fontWeight: 500 }}>Mot de passe modifié avec succès.</span>
          </div>
        )}

        <form onSubmit={handlePwChange} noValidate className="space-y-4">
          {pwField("old-pw", "Mot de passe actuel", oldPw, setOldPw, showOld, setShowOld)}
          {pwField("new-pw", "Nouveau mot de passe", newPw, setNewPw, showNew, setShowNew)}
          {pwField("confirm-pw", "Confirmer le nouveau mot de passe", confirmPw, setConfirmPw, false, () => {})}

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg flex items-center gap-2 transition-opacity"
            style={{ background: saving ? "#93B4EF" : "#1E40AF", color: "#fff", fontSize: 14, fontWeight: 500 }}
          >
            {saving ? (
              <>
                <svg className="animate-spin" width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="7" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                  <path d="M9 2a7 7 0 0 1 7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Enregistrement…
              </>
            ) : (
              <>Modifier le mot de passe</>
            )}
          </button>
        </form>
      </div>

      {/* Session info */}
      <div className="bg-white rounded-xl border border-[#D7DEE8] p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={16} color="#1E40AF" strokeWidth={1.5} />
          <h2 style={{ fontSize: 15, fontWeight: 600, color: "#0B1220", lineHeight: "20px" }}>
            Session et sécurité
          </h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-[#F3F5F8]">
            <div style={{ fontSize: 13, color: "#445066" }}>Expiration de session</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#0B1220" }}>8 heures</div>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-[#F3F5F8]">
            <div style={{ fontSize: 13, color: "#445066" }}>Dernière connexion</div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#0B1220" }}>
              {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div style={{ fontSize: 13, color: "#445066" }}>Journalisation des accès</div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#166534]" />
              <span style={{ fontSize: 14, fontWeight: 500, color: "#166534" }}>Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Security notice */}
      <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-4 flex gap-3">
        <Shield size={16} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#0B1220", lineHeight: "18px", marginBottom: 4 }}>
            Traçabilité des actions
          </div>
          <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>
            Toutes vos actions sur la plateforme (consultation de dossier, modification de programme, génération d'export) sont journalisées et auditables par l'administrateur.
          </p>
        </div>
      </div>
    </div>
  );
}
