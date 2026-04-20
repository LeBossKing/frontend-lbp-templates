import { useState } from "react";
import { Download, FileText, Table, RefreshCw, Clock, Loader, CheckCircle, XCircle, Plus } from "lucide-react";
import { useApp } from "../../context/AppContext";

type ExportStatus = "queued" | "running" | "ready" | "failed";

function StatusBadge({ status }: { status: ExportStatus }) {
  const config: Record<ExportStatus, { icon: React.ReactNode; label: string; color: string; bg: string; border: string }> = {
    queued: {
      icon: <Clock size={13} strokeWidth={1.5} />,
      label: "En file",
      color: "#1D4ED8",
      bg: "#DBEAFE",
      border: "#93C5FD",
    },
    running: {
      icon: (
        <svg className="animate-spin" width="13" height="13" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="2" opacity="0.3" />
          <path d="M9 2a7 7 0 0 1 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      label: "Génération en cours…",
      color: "#B45309",
      bg: "#FEF3C7",
      border: "#FDE68A",
    },
    ready: {
      icon: <CheckCircle size={13} strokeWidth={1.5} />,
      label: "Prêt — Télécharger",
      color: "#166534",
      bg: "#DCFCE7",
      border: "#A7F3D0",
    },
    failed: {
      icon: <XCircle size={13} strokeWidth={1.5} />,
      label: "Échec — Réessayer",
      color: "#B91C1C",
      bg: "#FEE2E2",
      border: "#FCA5A5",
    },
  };

  const c = config[status];
  return (
    <div
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}
    >
      {c.icon}
      <span style={{ fontSize: 12, fontWeight: 500, color: c.color }}>{c.label}</span>
    </div>
  );
}

export function Exports() {
  const { clinician, addExport, retryExport } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ ppid: "all", format: "pdf" as "pdf" | "csv" });

  const handleRequest = () => {
    addExport(form.ppid, form.format);
    setShowModal(false);
  };

  const formatIcon = (format: string) =>
    format === "pdf" ? (
      <FileText size={16} color="#B91C1C" strokeWidth={1.5} />
    ) : (
      <Table size={16} color="#166534" strokeWidth={1.5} />
    );

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
            Exports
          </h1>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 2 }}>
            Les exports sont asynchrones. Vous pouvez continuer à travailler pendant la génération.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg"
          style={{ background: "#1E40AF", color: "#fff", fontSize: 14, fontWeight: 500 }}
        >
          <Plus size={16} />
          Nouvel export
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
          <div className="bg-white rounded-2xl border border-[#D7DEE8] p-6 w-full max-w-sm shadow-lg">
            <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", marginBottom: 16 }}>
              Demander un export
            </h2>

            <div className="space-y-4">
              <div>
                <label style={{ fontSize: 13, fontWeight: 500, color: "#0B1220", display: "block", marginBottom: 6 }}>
                  Patient (PPID)
                </label>
                <select
                  value={form.ppid}
                  onChange={(e) => setForm({ ...form, ppid: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border bg-white"
                  style={{ borderColor: "#D7DEE8", fontSize: 14, color: "#0B1220", outline: "none" }}
                >
                  <option value="all">Tous les patients</option>
                  {clinician.patients.map((p) => (
                    <option key={p.ppid} value={p.ppid}>{p.ppid}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 13, fontWeight: 500, color: "#0B1220", display: "block", marginBottom: 6 }}>
                  Format
                </label>
                <div className="flex gap-3">
                  {(["pdf", "csv"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setForm({ ...form, format: f })}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border-2 transition-all"
                      style={{
                        borderColor: form.format === f ? "#1E40AF" : "#D7DEE8",
                        background: form.format === f ? "#EEF2FF" : "#fff",
                        color: form.format === f ? "#1E40AF" : "#445066",
                        fontSize: 14,
                        fontWeight: 500,
                      }}
                    >
                      {f === "pdf" ? <FileText size={16} /> : <Table size={16} />}
                      {f.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 rounded-lg border border-[#D7DEE8]"
                style={{ fontSize: 14, fontWeight: 500, color: "#445066" }}
              >
                Annuler
              </button>
              <button
                onClick={handleRequest}
                className="flex-1 py-2.5 rounded-lg"
                style={{ background: "#1E40AF", color: "#fff", fontSize: 14, fontWeight: 500 }}
              >
                Demander
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export jobs */}
      {clinician.exports.length === 0 ? (
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-12 flex flex-col items-center text-center">
          <Download size={40} color="#D7DEE8" strokeWidth={1} className="mb-4" />
          <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 6 }}>
            Aucun export
          </h2>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
            Cliquez sur « Nouvel export » pour générer un rapport PDF ou un fichier CSV.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {clinician.exports.map((job) => (
            <div
              key={job.id}
              className="rounded-xl border border-[#D7DEE8] bg-white p-4 flex items-center gap-4"
            >
              {/* Format icon */}
              <div className="w-10 h-10 rounded-lg bg-[#F3F5F8] flex items-center justify-center shrink-0">
                {formatIcon(job.format)}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>
                  {job.label}
                </div>
                <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginTop: 2 }}>
                  Demandé le{" "}
                  {new Date(job.requestDate).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>

              {/* Status + action */}
              <div className="flex items-center gap-3 shrink-0">
                <StatusBadge status={job.status} />
                {job.status === "ready" && job.downloadUrl && (
                  <a
                    href={job.downloadUrl}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg"
                    style={{ background: "#166534", color: "#fff", fontSize: 13, fontWeight: 500, textDecoration: "none" }}
                    aria-label={`Télécharger ${job.label}`}
                  >
                    <Download size={14} />
                    Télécharger
                  </a>
                )}
                {job.status === "failed" && (
                  <button
                    onClick={() => retryExport(job.id)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D7DEE8]"
                    style={{ fontSize: 13, fontWeight: 500, color: "#B91C1C" }}
                  >
                    <RefreshCw size={13} />
                    Réessayer
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info */}
      <div className="mt-6 rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3">
        <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
          Les exports sont générés en arrière-plan. Actualisez la page pour voir l'état mis à jour. Un export peut prendre de quelques secondes à plusieurs minutes selon le volume de données.
        </p>
      </div>
    </div>
  );
}
