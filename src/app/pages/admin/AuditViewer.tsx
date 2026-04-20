import { useState, useMemo } from "react";
import { Filter, ChevronDown, User, Shield, Stethoscope, FileText } from "lucide-react";
import { useApp } from "../../context/AppContext";
import type { AuditEntry } from "../../context/AppContext";

const ACTION_LABELS: Record<string, string> = {
  EXPORT_REQUESTED: "Export demandé",
  ODI_SUBMITTED: "ODI soumis",
  SESSION_LOGGED: "Séance enregistrée",
  PROGRAMME_UPDATED: "Programme modifié",
  CLINICIAN_CREATED: "Clinicien créé",
  NRS_SUBMITTED: "NRS soumis",
  INVITATION_CODE_GENERATED: "Code d'invitation généré",
  CONSENT_ACCEPTED: "Consentement accepté",
};

function RoleBadge({ role }: { role: AuditEntry["actorRole"] }) {
  const config: Record<typeof role, { icon: React.ReactNode; label: string; color: string; bg: string }> = {
    patient: { icon: <User size={11} strokeWidth={2} />, label: "Patient", color: "#1D4ED8", bg: "#DBEAFE" },
    clinician: { icon: <Stethoscope size={11} strokeWidth={2} />, label: "Clinicien", color: "#0F766E", bg: "#F0FDF4" },
    admin: { icon: <Shield size={11} strokeWidth={2} />, label: "Admin", color: "#445066", bg: "#F3F5F8" },
  };
  const c = config[role];
  return (
    <div
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full"
      style={{ background: c.bg, color: c.color }}
    >
      {c.icon}
      <span style={{ fontSize: 11, fontWeight: 500 }}>{c.label}</span>
    </div>
  );
}

export function AuditViewer() {
  const { admin } = useApp();
  const [filterRole, setFilterRole] = useState<"all" | AuditEntry["actorRole"]>("all");
  const [filterAction, setFilterAction] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const uniqueActions = useMemo(
    () => Array.from(new Set(admin.auditLogs.map((l) => l.action))),
    [admin.auditLogs]
  );

  const filtered = useMemo(() => {
    return admin.auditLogs.filter((log) => {
      if (filterRole !== "all" && log.actorRole !== filterRole) return false;
      if (filterAction !== "all" && log.action !== filterAction) return false;
      return true;
    });
  }, [admin.auditLogs, filterRole, filterAction]);

  return (
    <div className="p-6 max-w-5xl">
      {/* Header */}
      <div className="mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Audit viewer
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 2 }}>
          Journal complet des actions réalisées sur la plateforme.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-[#D7DEE8] p-4 mb-5 flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <Filter size={15} color="#445066" strokeWidth={1.5} />
          <span style={{ fontSize: 13, fontWeight: 500, color: "#0B1220" }}>Filtres</span>
        </div>

        {/* Role filter */}
        <div>
          <label style={{ fontSize: 12, color: "#445066", display: "block", marginBottom: 3 }}>Rôle</label>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value as typeof filterRole)}
            className="px-3 py-1.5 rounded-lg border bg-white"
            style={{ borderColor: "#D7DEE8", fontSize: 13, color: "#0B1220", outline: "none" }}
          >
            <option value="all">Tous les rôles</option>
            <option value="patient">Patient</option>
            <option value="clinician">Clinicien</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Action filter */}
        <div>
          <label style={{ fontSize: 12, color: "#445066", display: "block", marginBottom: 3 }}>Action</label>
          <select
            value={filterAction}
            onChange={(e) => setFilterAction(e.target.value)}
            className="px-3 py-1.5 rounded-lg border bg-white"
            style={{ borderColor: "#D7DEE8", fontSize: 13, color: "#0B1220", outline: "none" }}
          >
            <option value="all">Toutes les actions</option>
            {uniqueActions.map((a) => (
              <option key={a} value={a}>{ACTION_LABELS[a] ?? a}</option>
            ))}
          </select>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div
            className="px-2.5 py-1 rounded-full bg-[#EEF2FF]"
            style={{ fontSize: 12, fontWeight: 600, color: "#1E40AF" }}
          >
            {filtered.length} entrée{filtered.length !== 1 ? "s" : ""}
          </div>
          {(filterRole !== "all" || filterAction !== "all") && (
            <button
              onClick={() => { setFilterRole("all"); setFilterAction("all"); }}
              className="px-2.5 py-1 rounded-full border border-[#D7DEE8] hover:bg-[#F3F5F8]"
              style={{ fontSize: 12, color: "#445066" }}
            >
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-12 flex flex-col items-center text-center">
          <FileText size={40} color="#D7DEE8" strokeWidth={1} className="mb-4" />
          <p style={{ fontSize: 16, color: "#445066" }}>Aucune entrée correspondant aux filtres sélectionnés.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-[#D7DEE8] overflow-hidden">
          {/* Header */}
          <div
            className="grid px-4 py-3 border-b border-[#D7DEE8]"
            style={{ gridTemplateColumns: "180px 90px 1fr 120px 1fr 24px", background: "#F3F5F8", gap: 12 }}
          >
            {["Horodatage", "Rôle", "Acteur", "Action", "Ressource / PPID", ""].map((h) => (
              <div key={h} style={{ fontSize: 12, fontWeight: 600, color: "#445066" }}>{h}</div>
            ))}
          </div>

          <div className="divide-y divide-[#D7DEE8]">
            {filtered.map((log) => {
              const isExpanded = expanded === log.id;
              return (
                <div key={log.id}>
                  <button
                    onClick={() => setExpanded(isExpanded ? null : log.id)}
                    className="w-full grid px-4 py-3 text-left hover:bg-[#F9FAFB] transition-colors"
                    style={{ gridTemplateColumns: "180px 90px 1fr 120px 1fr 24px", gap: 12, alignItems: "center" }}
                    aria-expanded={isExpanded}
                  >
                    {/* Timestamp */}
                    <div>
                      <div style={{ fontSize: 12, color: "#0B1220", lineHeight: "16px" }}>
                        {new Date(log.timestamp).toLocaleDateString("fr-FR")}
                      </div>
                      <div style={{ fontFamily: "monospace", fontSize: 11, color: "#445066", lineHeight: "14px" }}>
                        {new Date(log.timestamp).toLocaleTimeString("fr-FR")}
                      </div>
                    </div>

                    {/* Role */}
                    <div><RoleBadge role={log.actorRole} /></div>

                    {/* Actor */}
                    <div
                      style={{
                        fontFamily: "monospace",
                        fontSize: 12,
                        color: "#0B1220",
                        lineHeight: "16px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {log.actor}
                    </div>

                    {/* Action */}
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 500,
                        color: "#0B1220",
                        lineHeight: "16px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {ACTION_LABELS[log.action] ?? log.action}
                    </div>

                    {/* Resource / PPID */}
                    <div>
                      <div style={{ fontSize: 12, color: "#445066" }}>{log.resource}</div>
                      {log.ppid && (
                        <div style={{ fontFamily: "monospace", fontSize: 11, color: "#1E40AF" }}>{log.ppid}</div>
                      )}
                    </div>

                    {/* Expand */}
                    <ChevronDown
                      size={14}
                      color="#445066"
                      strokeWidth={1.5}
                      style={{ transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform 0.15s" }}
                    />
                  </button>

                  {/* Expanded detail */}
                  {isExpanded && (
                    <div className="px-4 py-3 border-t border-[#F3F5F8] bg-[#F9FAFB]">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <div style={{ fontSize: 11, color: "#445066", marginBottom: 2 }}>Horodatage ISO</div>
                          <div style={{ fontFamily: "monospace", fontSize: 12, color: "#0B1220" }}>{log.timestamp}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: "#445066", marginBottom: 2 }}>Acteur</div>
                          <div style={{ fontFamily: "monospace", fontSize: 12, color: "#0B1220" }}>{log.actor}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: "#445066", marginBottom: 2 }}>Action brute</div>
                          <div style={{ fontFamily: "monospace", fontSize: 12, color: "#0B1220" }}>{log.action}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: "#445066", marginBottom: 2 }}>Adresse IP</div>
                          <div style={{ fontFamily: "monospace", fontSize: 12, color: "#0B1220" }}>{log.ip}</div>
                        </div>
                        {log.ppid && (
                          <div>
                            <div style={{ fontSize: 11, color: "#445066", marginBottom: 2 }}>PPID concerné</div>
                            <div style={{ fontFamily: "monospace", fontSize: 12, color: "#1E40AF" }}>{log.ppid}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Notice */}
      <div className="mt-6 rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3">
        <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
          Le journal d'audit est en lecture seule. Aucune modification ni suppression n'est possible. Toutes les actions sensibles sont enregistrées avec horodatage, acteur et adresse IP.
        </p>
      </div>
    </div>
  );
}
