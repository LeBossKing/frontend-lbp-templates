import { useState } from "react";
import { Copy, Check, ShieldCheck, AlertCircle, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { useApp } from "../../context/AppContext";

export function MonPPID() {
  const { patient } = useApp();
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopy = () => {
    navigator.clipboard.writeText(patient.ppid).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="px-4 py-5">
      <div className="mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Mon PPID
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 4 }}>
          Votre identifiant pseudonyme. Il est utilisé par votre clinicien pour accéder à votre suivi.
        </p>
      </div>

      {/* PPID Card */}
      <div className="rounded-2xl border-2 border-[#1E40AF] bg-[#EEF2FF] p-6 mb-5">
        <div style={{ fontSize: 12, color: "#1E40AF", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>
          Votre PPID
        </div>
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 24,
            fontWeight: 700,
            color: "#0B1220",
            letterSpacing: "0.12em",
            wordBreak: "break-all",
            lineHeight: "32px",
            marginBottom: 16,
          }}
        >
          {patient.ppid}
        </div>
        <button
          onClick={handleCopy}
          className="w-full rounded-xl py-3 flex items-center justify-center gap-2 transition-all"
          style={{
            background: copied ? "#DCFCE7" : "#1E40AF",
            color: copied ? "#166534" : "#fff",
            fontSize: 15,
            fontWeight: 500,
            minHeight: 48,
            border: copied ? "1px solid #166534" : "none",
          }}
          aria-label="Copier le PPID dans le presse-papiers"
        >
          {copied ? (
            <>
              <Check size={18} />
              PPID copié !
            </>
          ) : (
            <>
              <Copy size={18} />
              Copier le PPID
            </>
          )}
        </button>
      </div>

      {/* Warning */}
      <div className="rounded-xl border border-[#FCA5A5] bg-[#FEE2E2] p-4 mb-5 flex gap-3">
        <AlertCircle size={18} color="#B91C1C" strokeWidth={1.5} className="shrink-0 mt-0.5" />
        <div>
          <div style={{ fontSize: 14, fontWeight: 500, color: "#B91C1C", lineHeight: "20px", marginBottom: 4 }}>
            Identifiant pseudonyme. Conservez-le.
          </div>
          <p style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>
            Aucune récupération par e-mail dans le MVP. Si vous perdez votre PPID et vos identifiants, vous devrez créer un nouveau compte.
          </p>
        </div>
      </div>

      {/* Info sections */}
      <div className="rounded-xl border border-[#D7DEE8] bg-white divide-y divide-[#D7DEE8] overflow-hidden mb-4">
        <div className="px-4 py-3">
          <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginBottom: 2 }}>Statut du lien</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: patient.isLinked ? "#166534" : "#B91C1C" }} />
            <span style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>
              {patient.isLinked ? `Lié à ${patient.linkedClinicianName}` : "Aucun clinicien lié"}
            </span>
          </div>
        </div>
        <div className="px-4 py-3">
          <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginBottom: 2 }}>Consentement</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#166534]" />
            <span style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>
              Accepté — v{patient.consentVersion}
            </span>
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="rounded-xl border border-[#D7DEE8] bg-white divide-y divide-[#D7DEE8] overflow-hidden mb-4">
        <button
          onClick={() => navigate("/patient/lier-clinicien")}
          className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-[#F3F5F8] transition-colors"
        >
          <span style={{ fontSize: 14, color: "#0B1220", lineHeight: "20px" }}>Lier un clinicien</span>
          <ChevronRight size={16} color="#D7DEE8" strokeWidth={2} className="ml-auto" />
        </button>
        <button
          onClick={() => navigate("/patient/aide")}
          className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-[#F3F5F8] transition-colors"
        >
          <span style={{ fontSize: 14, color: "#0B1220", lineHeight: "20px" }}>Aide / Perte d'accès</span>
          <ChevronRight size={16} color="#D7DEE8" strokeWidth={2} className="ml-auto" />
        </button>
      </div>

      <div className="rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3 flex gap-2">
        <ShieldCheck size={14} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
        <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
          Votre PPID ne contient aucune information personnelle. Il est utilisé exclusivement pour lier vos données cliniques à votre clinicien.
        </p>
      </div>
    </div>
  );
}
