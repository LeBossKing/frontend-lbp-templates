import { useState } from "react";
import { Users, Plus, Power, RotateCcw, AlertTriangle, Check, X } from "lucide-react";
import { useApp } from "../../context/AppContext";
import type { ClinicianAccount } from "../../context/AppContext";

type ModalType = "disable" | "enable" | "reset" | null;

export function ComptesClinicians() {
  const { admin, toggleClinicianStatus } = useApp();
  const [modal, setModal] = useState<{ type: ModalType; clinician: ClinicianAccount | null }>({ type: null, clinician: null });
  const [actionDone, setActionDone] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!modal.clinician) return;
    await new Promise((r) => setTimeout(r, 600));
    if (modal.type === "disable" || modal.type === "enable") {
      toggleClinicianStatus(modal.clinician.id);
    }
    setActionDone(modal.clinician.id);
    setModal({ type: null, clinician: null });
    setTimeout(() => setActionDone(null), 3000);
  };

  return (
    <div className="p-6 max-w-5xl">
      {/* Confirm modal */}
      {modal.type && modal.clinician && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
          <div className="bg-white rounded-2xl border border-[#D7DEE8] p-6 w-full max-w-sm shadow-lg">
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle size={20} color="#B45309" strokeWidth={1.5} className="shrink-0 mt-0.5" />
              <div>
                <h2 style={{ fontSize: 15, fontWeight: 600, color: "#0B1220", lineHeight: "20px", marginBottom: 4 }}>
                  {modal.type === "disable" ? "Désactiver le compte" :
                   modal.type === "enable" ? "Réactiver le compte" : "Réinitialiser l'accès"}
                </h2>
                <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>
                  {modal.type === "disable"
                    ? `Le compte de ${modal.clinician.name} sera désactivé. Ses patients ne pourront plus partager de données avec lui.`
                    : modal.type === "enable"
                    ? `Le compte de ${modal.clinician.name} sera réactivé.`
                    : `Un lien de réinitialisation sera envoyé à l'administrateur pour ${modal.clinician.name}.`}
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setModal({ type: null, clinician: null })}
                className="flex-1 py-2.5 rounded-lg border border-[#D7DEE8] flex items-center justify-center gap-2"
                style={{ fontSize: 14, color: "#445066" }}
              >
                <X size={16} />
                Annuler
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2"
                style={{
                  background: modal.type === "disable" ? "#B91C1C" : "#1E40AF",
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                <Check size={16} />
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
            Comptes cliniciens
          </h1>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 2 }}>
            {admin.clinicians.length} compte{admin.clinicians.length !== 1 ? "s" : ""} enregistré{admin.clinicians.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg"
          style={{ background: "#1E40AF", color: "#fff", fontSize: 14, fontWeight: 500 }}
        >
          <Plus size={16} />
          Nouveau clinicien
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-[#D7DEE8] p-4">
          <div style={{ fontSize: 11, color: "#445066", marginBottom: 4 }}>Total</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#0B1220" }}>{admin.clinicians.length}</div>
        </div>
        <div className="bg-white rounded-xl border border-[#D7DEE8] p-4">
          <div style={{ fontSize: 11, color: "#445066", marginBottom: 4 }}>Actifs</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#166534" }}>
            {admin.clinicians.filter((c) => c.status === "active").length}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#D7DEE8] p-4">
          <div style={{ fontSize: 11, color: "#445066", marginBottom: 4 }}>Désactivés</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#B91C1C" }}>
            {admin.clinicians.filter((c) => c.status === "disabled").length}
          </div>
        </div>
      </div>

      {/* Table */}
      {admin.clinicians.length === 0 ? (
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-12 flex flex-col items-center text-center">
          <Users size={40} color="#D7DEE8" strokeWidth={1} className="mb-4" />
          <p style={{ fontSize: 16, color: "#445066" }}>Aucun compte clinicien.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#D7DEE8] overflow-hidden">
          {/* Table header */}
          <div
            className="grid gap-4 px-4 py-3 border-b border-[#D7DEE8]"
            style={{ gridTemplateColumns: "2fr 1fr 80px 80px 160px", background: "#F3F5F8" }}
          >
            {["Clinicien", "Créé le", "Patients", "Statut", "Actions"].map((h) => (
              <div key={h} style={{ fontSize: 12, fontWeight: 600, color: "#445066" }}>{h}</div>
            ))}
          </div>

          <div className="divide-y divide-[#D7DEE8]">
            {admin.clinicians.map((c) => {
              const isActive = c.status === "active";
              return (
                <div
                  key={c.id}
                  className="grid gap-4 px-4 py-4 items-center"
                  style={{
                    gridTemplateColumns: "2fr 1fr 80px 80px 160px",
                    background: actionDone === c.id ? "#F0FDF4" : "#fff",
                    transition: "background 0.3s",
                  }}
                >
                  {/* Name */}
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>{c.email}</div>
                  </div>

                  {/* Created */}
                  <div style={{ fontSize: 13, color: "#445066" }}>
                    {new Date(c.createdDate).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}
                  </div>

                  {/* Patients */}
                  <div style={{ fontSize: 14, fontWeight: 500, color: "#1E40AF" }}>{c.patientsCount}</div>

                  {/* Status */}
                  <div>
                    <div
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                      style={{
                        background: isActive ? "#DCFCE7" : "#FEE2E2",
                        border: `1px solid ${isActive ? "#A7F3D0" : "#FCA5A5"}`,
                      }}
                    >
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: isActive ? "#166534" : "#B91C1C" }} />
                      <span style={{ fontSize: 11, fontWeight: 500, color: isActive ? "#166534" : "#B91C1C" }}>
                        {isActive ? "Actif" : "Désactivé"}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setModal({ type: isActive ? "disable" : "enable", clinician: c })}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D7DEE8] hover:bg-[#F3F5F8] transition-colors"
                      style={{ fontSize: 12, fontWeight: 500, color: isActive ? "#B91C1C" : "#166534" }}
                      title={isActive ? "Désactiver" : "Réactiver"}
                    >
                      <Power size={13} strokeWidth={1.5} />
                      {isActive ? "Désactiver" : "Réactiver"}
                    </button>
                    <button
                      onClick={() => setModal({ type: "reset", clinician: c })}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D7DEE8] hover:bg-[#F3F5F8] transition-colors"
                      style={{ fontSize: 12, fontWeight: 500, color: "#445066" }}
                      title="Réinitialiser l'accès"
                    >
                      <RotateCcw size={13} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
