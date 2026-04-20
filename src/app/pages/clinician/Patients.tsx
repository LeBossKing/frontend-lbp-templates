import { useState } from "react";
import { useNavigate } from "react-router";
import { Users, Plus, Copy, Check, RefreshCw, AlertTriangle, ChevronRight, X } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function Patients() {
  const { clinician, generateInvitationCode } = useApp();
  const navigate = useNavigate();
  const [copiedCode, setCopiedCode] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 800));
    generateInvitationCode();
    setGenerating(false);
    setShowCodeModal(true);
  };

  const handleCopyCode = () => {
    if (clinician.invitationCode) {
      navigator.clipboard.writeText(clinician.invitationCode).catch(() => {});
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    }
  };

  const alertColor = (sev: string) => {
    if (sev === "high") return { text: "#B91C1C", bg: "#FEE2E2", border: "#FCA5A5" };
    if (sev === "moderate") return { text: "#B45309", bg: "#FEF3C7", border: "#FDE68A" };
    return { text: "#166534", bg: "#DCFCE7", border: "#A7F3D0" };
  };

  const nrsColor = (s: number) => s <= 3 ? "#166534" : s <= 6 ? "#B45309" : "#B91C1C";

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
            Patients (PPID)
          </h1>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 2 }}>
            {clinician.patients.length} patient{clinician.patients.length !== 1 ? "s" : ""} lié{clinician.patients.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg transition-opacity"
          style={{ background: "#1E40AF", color: "#fff", fontSize: 14, fontWeight: 500 }}
        >
          {generating ? (
            <>
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                <path d="M9 2a7 7 0 0 1 7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Génération…
            </>
          ) : (
            <>
              <Plus size={16} />
              Générer un code d'invitation
            </>
          )}
        </button>
      </div>

      {/* Invitation code modal */}
      {showCodeModal && clinician.invitationCode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
          <div className="bg-white rounded-2xl border border-[#D7DEE8] p-6 w-full max-w-sm shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220" }}>Code d'invitation généré</h2>
              <button onClick={() => setShowCodeModal(false)} className="p-1 rounded hover:bg-[#F3F5F8]">
                <X size={18} color="#445066" />
              </button>
            </div>
            <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px", marginBottom: 12 }}>
              Communiquez ce code à votre patient <strong style={{ color: "#0B1220" }}>hors plateforme</strong> (téléphone, consultation, messagerie sécurisée).
            </p>
            <div className="rounded-xl bg-[#EEF2FF] border border-[#1E40AF]/20 p-4 mb-3">
              <div style={{ fontFamily: "monospace", fontSize: 22, fontWeight: 700, color: "#0B1220", letterSpacing: "0.1em", textAlign: "center" }}>
                {clinician.invitationCode}
              </div>
            </div>
            <div className="flex items-center gap-1.5 mb-4">
              <div className="w-2 h-2 rounded-full bg-[#B45309]" />
              <span style={{ fontSize: 12, color: "#B45309", lineHeight: "16px" }}>
                Expire le {clinician.invitationExpiry ? new Date(clinician.invitationExpiry).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—"}
              </span>
            </div>
            <button
              onClick={handleCopyCode}
              className="w-full rounded-xl py-3 flex items-center justify-center gap-2"
              style={{ background: copiedCode ? "#DCFCE7" : "#1E40AF", color: copiedCode ? "#166534" : "#fff", fontSize: 14, fontWeight: 500 }}
            >
              {copiedCode ? <><Check size={16} /> Copié !</> : <><Copy size={16} /> Copier le code</>}
            </button>
          </div>
        </div>
      )}

      {/* Empty state */}
      {clinician.patients.length === 0 ? (
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-12 flex flex-col items-center text-center">
          <Users size={40} color="#D7DEE8" strokeWidth={1} className="mb-4" />
          <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 8 }}>
            Aucun patient lié
          </h2>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", maxWidth: 300 }}>
            Générez un code d'invitation et communiquez-le à votre patient. Il devra le saisir dans l'application pour lier son compte.
          </p>
        </div>
      ) : (
        /* Patient table */
        <div className="bg-white rounded-xl border border-[#D7DEE8] overflow-hidden">
          {/* Table header */}
          <div
            className="grid gap-4 px-4 py-3 border-b border-[#D7DEE8]"
            style={{
              gridTemplateColumns: "1fr 80px 80px 80px 120px 40px",
              background: "#F3F5F8",
            }}
          >
            {["PPID", "NRS", "ODI", "Séances", "Statut", ""].map((h) => (
              <div key={h} style={{ fontSize: 12, fontWeight: 600, color: "#445066", lineHeight: "16px" }}>{h}</div>
            ))}
          </div>

          {/* Rows */}
          <div className="divide-y divide-[#D7DEE8]">
            {clinician.patients.map((p) => {
              const alert = alertColor(p.alertSeverity);
              return (
                <button
                  key={p.ppid}
                  onClick={() => navigate(`/clinicien/patient/${p.ppid}`)}
                  className="w-full grid gap-4 px-4 py-3.5 text-left hover:bg-[#F3F5F8] transition-colors"
                  style={{ gridTemplateColumns: "1fr 80px 80px 80px 120px 40px", alignItems: "center" }}
                >
                  {/* PPID */}
                  <div>
                    <div style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 500, color: "#0B1220", lineHeight: "18px" }}>
                      {p.ppid}
                    </div>
                    <div style={{ fontSize: 11, color: "#445066", lineHeight: "14px", marginTop: 1 }}>
                      Lié le {new Date(p.linkedDate).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                    </div>
                  </div>

                  {/* NRS */}
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: nrsColor(p.lastNRS) }}>
                      {p.lastNRS}<span style={{ fontSize: 11, color: "#445066" }}>/10</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#445066", lineHeight: "14px" }}>
                      {new Date(p.lastNRSDate).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                    </div>
                  </div>

                  {/* ODI */}
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#0F766E" }}>
                      {p.lastODI}<span style={{ fontSize: 11, color: "#445066" }}>%</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#445066", lineHeight: "14px" }}>
                      {new Date(p.lastODIDate).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                    </div>
                  </div>

                  {/* Sessions */}
                  <div style={{ fontSize: 16, fontWeight: 600, color: "#1E40AF" }}>
                    {p.sessionsCount}
                  </div>

                  {/* Status */}
                  <div>
                    {p.hasAlert ? (
                      <div
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                        style={{ background: alert.bg, border: `1px solid ${alert.border}` }}
                      >
                        <AlertTriangle size={12} color={alert.text} strokeWidth={2} />
                        <span style={{ fontSize: 12, fontWeight: 500, color: alert.text }}>
                          {p.alertSeverity === "high" ? "Alerte haute" : "Modérée"}
                        </span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] border border-[#A7F3D0]">
                        <div className="w-2 h-2 rounded-full bg-[#166534]" />
                        <span style={{ fontSize: 12, fontWeight: 500, color: "#166534" }}>Stable</span>
                      </div>
                    )}
                  </div>

                  <ChevronRight size={16} color="#D7DEE8" strokeWidth={2} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile cards (shown on small screens) */}
      <div className="md:hidden mt-4 space-y-3">
        {clinician.patients.map((p) => {
          const alert = alertColor(p.alertSeverity);
          return (
            <button
              key={`m-${p.ppid}`}
              onClick={() => navigate(`/clinicien/patient/${p.ppid}`)}
              className="w-full rounded-xl border border-[#D7DEE8] bg-white p-4 text-left flex items-center gap-3"
            >
              <div className="flex-1">
                <div style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 600, color: "#0B1220" }}>{p.ppid}</div>
                <div className="flex items-center gap-3 mt-1">
                  <span style={{ fontSize: 12, color: nrsColor(p.lastNRS) }}>NRS: {p.lastNRS}/10</span>
                  <span style={{ fontSize: 12, color: "#445066" }}>·</span>
                  <span style={{ fontSize: 12, color: "#0F766E" }}>ODI: {p.lastODI}%</span>
                </div>
              </div>
              {p.hasAlert && <AlertTriangle size={16} color={alert.text} strokeWidth={2} />}
              <ChevronRight size={16} color="#D7DEE8" strokeWidth={2} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
