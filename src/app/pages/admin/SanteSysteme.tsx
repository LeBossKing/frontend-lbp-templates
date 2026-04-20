import { useState } from "react";
import { Activity, Database, Zap, HardDrive, Globe, RefreshCw } from "lucide-react";
import { useApp } from "../../context/AppContext";

type HealthStatus = "ok" | "degraded" | "down";

function StatusBadge({ status }: { status: HealthStatus }) {
  const config: Record<HealthStatus, { label: string; color: string; bg: string; border: string; dot: string }> = {
    ok: { label: "Opérationnel", color: "#166534", bg: "#DCFCE7", border: "#A7F3D0", dot: "#166534" },
    degraded: { label: "Dégradé", color: "#B45309", bg: "#FEF3C7", border: "#FDE68A", dot: "#B45309" },
    down: { label: "Hors service", color: "#B91C1C", bg: "#FEE2E2", border: "#FCA5A5", dot: "#B91C1C" },
  };
  const c = config[status];
  return (
    <div
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
      style={{ background: c.bg, border: `1px solid ${c.border}` }}
    >
      <div
        className="w-2 h-2 rounded-full"
        style={{
          background: c.dot,
          boxShadow: status === "ok" ? `0 0 0 3px ${c.dot}30` : "none",
        }}
      />
      <span style={{ fontSize: 12, fontWeight: 500, color: c.color }}>{c.label}</span>
    </div>
  );
}

export function SanteSysteme() {
  const { admin } = useApp();
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLastRefresh(new Date());
    setRefreshing(false);
  };

  const services: Array<{
    key: keyof typeof admin.systemHealth;
    label: string;
    description: string;
    icon: React.ReactNode;
    endpoint?: string;
  }> = [
    {
      key: "api",
      label: "API REST",
      description: "Endpoints applicatifs — /health, /api/v1/*",
      icon: <Globe size={20} color="#1E40AF" strokeWidth={1.5} />,
      endpoint: "/health",
    },
    {
      key: "database",
      label: "Base de données",
      description: "PostgreSQL — connexions, latence, intégrité",
      icon: <Database size={20} color="#0F766E" strokeWidth={1.5} />,
      endpoint: "/health/db",
    },
    {
      key: "redis",
      label: "Redis",
      description: "Cache et files de tâches",
      icon: <Zap size={20} color="#B45309" strokeWidth={1.5} />,
      endpoint: "/health/redis",
    },
    {
      key: "celery",
      label: "Celery (workers)",
      description: "Traitement asynchrone des exports",
      icon: <Activity size={20} color="#B91C1C" strokeWidth={1.5} />,
      endpoint: "/health/celery",
    },
    {
      key: "exportStorage",
      label: "Stockage exports",
      description: "Object storage — fichiers PDF et CSV",
      icon: <HardDrive size={20} color="#166534" strokeWidth={1.5} />,
      endpoint: "/health/storage",
    },
  ];

  const allOk = Object.values(admin.systemHealth).every((s) => s === "ok");
  const hasDown = Object.values(admin.systemHealth).some((s) => s === "down");
  const hasDegraded = Object.values(admin.systemHealth).some((s) => s === "degraded");

  const globalStatus: HealthStatus = hasDown ? "down" : hasDegraded ? "degraded" : "ok";

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
            Santé système
          </h1>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 2 }}>
            Actualisé le {lastRefresh.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D7DEE8] bg-white hover:bg-[#F3F5F8] transition-colors"
          style={{ fontSize: 14, fontWeight: 500, color: "#0B1220" }}
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} strokeWidth={1.5} />
          {refreshing ? "Vérification…" : "Actualiser"}
        </button>
      </div>

      {/* Global status */}
      <div
        className="rounded-xl p-4 mb-6 flex items-center gap-4"
        style={{
          background: globalStatus === "ok" ? "#DCFCE7" : globalStatus === "degraded" ? "#FEF3C7" : "#FEE2E2",
          border: `1px solid ${globalStatus === "ok" ? "#A7F3D0" : globalStatus === "degraded" ? "#FDE68A" : "#FCA5A5"}`,
        }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "white/60" }}
        >
          <Activity
            size={24}
            strokeWidth={1.5}
            color={globalStatus === "ok" ? "#166534" : globalStatus === "degraded" ? "#B45309" : "#B91C1C"}
          />
        </div>
        <div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              lineHeight: "24px",
              color: globalStatus === "ok" ? "#166534" : globalStatus === "degraded" ? "#B45309" : "#B91C1C",
            }}
          >
            {globalStatus === "ok"
              ? "Tous les services sont opérationnels"
              : globalStatus === "degraded"
              ? "Certains services sont dégradés"
              : "Un ou plusieurs services sont hors ligne"}
          </div>
          <div
            style={{
              fontSize: 13,
              color: globalStatus === "ok" ? "#166534" : globalStatus === "degraded" ? "#B45309" : "#B91C1C",
              lineHeight: "18px",
              marginTop: 2,
            }}
          >
            {allOk
              ? "Aucune intervention requise."
              : hasDegraded && !hasDown
              ? "Surveillez l'évolution. Aucune interruption de service détectée."
              : "Intervention requise. Vérifiez les services concernés."}
          </div>
        </div>
      </div>

      {/* Service cards */}
      <div className="space-y-3">
        {services.map(({ key, label, description, icon, endpoint }) => {
          const status = admin.systemHealth[key];
          return (
            <div
              key={key}
              className="bg-white rounded-xl border border-[#D7DEE8] p-4 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F3F5F8] flex items-center justify-center shrink-0">
                {icon}
              </div>
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 15, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>
                  {label}
                </div>
                <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginTop: 1 }}>
                  {description}
                </div>
                {endpoint && (
                  <div style={{ fontFamily: "monospace", fontSize: 11, color: "#445066", marginTop: 2 }}>
                    {endpoint}
                  </div>
                )}
              </div>
              <div className="shrink-0">
                <StatusBadge status={status} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 rounded-xl border border-[#D7DEE8] bg-white p-4">
        <h3 style={{ fontSize: 13, fontWeight: 600, color: "#0B1220", lineHeight: "18px", marginBottom: 10 }}>
          Niveaux de santé
        </h3>
        <div className="space-y-2">
          {[
            { status: "ok" as HealthStatus, desc: "Service pleinement fonctionnel." },
            { status: "degraded" as HealthStatus, desc: "Performances réduites. Monitoring renforcé." },
            { status: "down" as HealthStatus, desc: "Service indisponible. Intervention requise." },
          ].map(({ status, desc }) => (
            <div key={status} className="flex items-center gap-3">
              <StatusBadge status={status} />
              <span style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
