import React, { createContext, useContext, useState, ReactNode } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface NRSEntry {
  id: string;
  date: string;
  score: number;
}

export interface ODIEntry {
  id: string;
  date: string;
  score: number;
  scorePercent: number;
  answers: number[];
}

export interface Session {
  id: string;
  date: string;
  label: string;
}

export interface PatientState {
  isLoggedIn: boolean;
  ppid: string;
  username: string;
  isLinked: boolean;
  linkedClinicianName: string | null;
  consentAccepted: boolean;
  consentVersion: string;
  consentDate: string;
  nrsEntries: NRSEntry[];
  odiEntries: ODIEntry[];
  sessions: Session[];
}

export interface PatientRecord {
  ppid: string;
  lastNRS: number;
  lastNRSDate: string;
  lastODI: number;
  lastODIDate: string;
  sessionsCount: number;
  hasAlert: boolean;
  alertSeverity: "none" | "moderate" | "high";
  linkedDate: string;
  nrsHistory: { date: string; score: number }[];
  odiHistory: { date: string; scorePercent: number }[];
}

export interface Alert {
  id: string;
  ppid: string;
  type: string;
  message: string;
  severity: "moderate" | "high";
  date: string;
  read: boolean;
}

export interface ExportJob {
  id: string;
  ppid: string | "all";
  label: string;
  format: "pdf" | "csv";
  requestDate: string;
  status: "queued" | "running" | "ready" | "failed";
  downloadUrl?: string;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  frequency: string;
  volume: string;
  progression: string;
  instructions: string;
}

export interface Program {
  ppid: string;
  exercises: Exercise[];
  updatedDate: string;
}

export interface ClinicianState {
  isLoggedIn: boolean;
  name: string;
  patients: PatientRecord[];
  alerts: Alert[];
  exports: ExportJob[];
  programs: Record<string, Program>;
  invitationCode: string | null;
  invitationExpiry: string | null;
}

export interface ClinicianAccount {
  id: string;
  name: string;
  email: string;
  status: "active" | "disabled";
  patientsCount: number;
  createdDate: string;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: "patient" | "clinician" | "admin";
  action: string;
  resource: string;
  ppid?: string;
  ip: string;
}

export interface AdminState {
  isLoggedIn: boolean;
  clinicians: ClinicianAccount[];
  auditLogs: AuditEntry[];
  systemHealth: {
    api: "ok" | "degraded" | "down";
    database: "ok" | "degraded" | "down";
    redis: "ok" | "degraded" | "down";
    celery: "ok" | "degraded" | "down";
    exportStorage: "ok" | "degraded" | "down";
  };
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const mockPatientRecords: PatientRecord[] = [
  {
    ppid: "LBP-X7K2-M9P3",
    lastNRS: 4,
    lastNRSDate: "2026-03-06",
    lastODI: 28,
    lastODIDate: "2026-03-02",
    sessionsCount: 12,
    hasAlert: false,
    alertSeverity: "none",
    linkedDate: "2026-02-10",
    nrsHistory: [
      { date: "2026-02-20", score: 7 },
      { date: "2026-02-23", score: 6 },
      { date: "2026-02-26", score: 6 },
      { date: "2026-03-01", score: 5 },
      { date: "2026-03-04", score: 4 },
      { date: "2026-03-06", score: 4 },
    ],
    odiHistory: [
      { date: "2026-02-15", scorePercent: 42 },
      { date: "2026-03-02", scorePercent: 28 },
    ],
  },
  {
    ppid: "LBP-R4T9-W2Q7",
    lastNRS: 7,
    lastNRSDate: "2026-03-05",
    lastODI: 56,
    lastODIDate: "2026-03-01",
    sessionsCount: 3,
    hasAlert: true,
    alertSeverity: "high",
    linkedDate: "2026-02-28",
    nrsHistory: [
      { date: "2026-03-01", score: 8 },
      { date: "2026-03-03", score: 7 },
      { date: "2026-03-05", score: 7 },
    ],
    odiHistory: [
      { date: "2026-03-01", scorePercent: 56 },
    ],
  },
  {
    ppid: "LBP-K1N5-P8L4",
    lastNRS: 3,
    lastNRSDate: "2026-03-04",
    lastODI: 16,
    lastODIDate: "2026-02-25",
    sessionsCount: 22,
    hasAlert: false,
    alertSeverity: "none",
    linkedDate: "2026-01-15",
    nrsHistory: [
      { date: "2026-02-10", score: 6 },
      { date: "2026-02-17", score: 5 },
      { date: "2026-02-24", score: 4 },
      { date: "2026-03-04", score: 3 },
    ],
    odiHistory: [
      { date: "2026-02-01", scorePercent: 32 },
      { date: "2026-02-25", scorePercent: 16 },
    ],
  },
];

const mockAlerts: Alert[] = [
  {
    id: "a1",
    ppid: "LBP-R4T9-W2Q7",
    type: "NRS élevé",
    message: "Score NRS ≥ 7 sur 3 évaluations consécutives.",
    severity: "high",
    date: "2026-03-05",
    read: false,
  },
  {
    id: "a2",
    ppid: "LBP-R4T9-W2Q7",
    type: "Adhérence faible",
    message: "Moins de 2 séances enregistrées sur les 14 derniers jours.",
    severity: "moderate",
    date: "2026-03-04",
    read: false,
  },
  {
    id: "a3",
    ppid: "LBP-X7K2-M9P3",
    type: "ODI stable",
    message: "Amélioration de 14 points sur l'ODI en 2 semaines.",
    severity: "moderate",
    date: "2026-03-02",
    read: true,
  },
];

const mockExports: ExportJob[] = [
  {
    id: "e1",
    ppid: "LBP-X7K2-M9P3",
    label: "Rapport PDF — LBP-X7K2-M9P3",
    format: "pdf",
    requestDate: "2026-03-06T09:12:00",
    status: "ready",
    downloadUrl: "#",
  },
  {
    id: "e2",
    ppid: "all",
    label: "Export CSV — Tous les patients",
    format: "csv",
    requestDate: "2026-03-06T10:35:00",
    status: "running",
  },
  {
    id: "e3",
    ppid: "LBP-R4T9-W2Q7",
    label: "Rapport PDF — LBP-R4T9-W2Q7",
    format: "pdf",
    requestDate: "2026-03-06T08:00:00",
    status: "failed",
  },
  {
    id: "e4",
    ppid: "LBP-K1N5-P8L4",
    label: "Rapport PDF — LBP-K1N5-P8L4",
    format: "pdf",
    requestDate: "2026-03-06T11:00:00",
    status: "queued",
  },
];

const mockPrograms: Record<string, Program> = {
  "LBP-X7K2-M9P3": {
    ppid: "LBP-X7K2-M9P3",
    updatedDate: "2026-02-20",
    exercises: [
      {
        id: "ex1",
        title: "Étirement des ischio-jambiers",
        description: "Allongé sur le dos, tirez un genou vers la poitrine.",
        frequency: "Quotidien",
        volume: "3 × 30 s par côté",
        progression: "Augmenter à 45 s en semaine 3",
        instructions: "Maintenir la position sans forcer. Respirez normalement. Évitez la douleur vive.",
      },
      {
        id: "ex2",
        title: "Gainage abdominal",
        description: "Position planche sur les avant-bras, corps aligné.",
        frequency: "5 fois/semaine",
        volume: "3 × 20 s",
        progression: "Passer à 30 s en semaine 2, 45 s en semaine 4",
        instructions: "Ne pas cambrer le bas du dos. Serrer les abdominaux pendant toute la durée.",
      },
      {
        id: "ex3",
        title: "Marche thérapeutique",
        description: "Marche à allure modérée, terrain plat.",
        frequency: "Quotidien",
        volume: "20 min",
        progression: "Augmenter de 5 min par semaine",
        instructions: "Port de chaussures à amorti. Arrêtez si douleur > 4/10.",
      },
    ],
  },
  "LBP-R4T9-W2Q7": {
    ppid: "LBP-R4T9-W2Q7",
    updatedDate: "2026-03-01",
    exercises: [
      {
        id: "ex1",
        title: "Mobilisation lombaire douce",
        description: "En décubitus dorsal, rotation lente des genoux côte à côte.",
        frequency: "Quotidien",
        volume: "2 × 10 répétitions",
        progression: "Maintenir 4 semaines avant d'augmenter",
        instructions: "Très lent, sans douleur. Amplitude réduite si inconfort.",
      },
    ],
  },
  "LBP-K1N5-P8L4": {
    ppid: "LBP-K1N5-P8L4",
    updatedDate: "2026-02-28",
    exercises: [
      {
        id: "ex1",
        title: "Étirement des ischio-jambiers",
        description: "Allongé sur le dos, tirez un genou vers la poitrine.",
        frequency: "Quotidien",
        volume: "3 × 30 s par côté",
        progression: "Maintenir",
        instructions: "Maintenir la position sans forcer.",
      },
      {
        id: "ex2",
        title: "Gainage latéral",
        description: "Position planche latérale, corps aligné.",
        frequency: "4 fois/semaine",
        volume: "3 × 30 s par côté",
        progression: "Ajouter 10 s toutes les 2 semaines",
        instructions: "Hanches alignées. Ne pas laisser le bassin s'affaisser.",
      },
      {
        id: "ex3",
        title: "Marche thérapeutique",
        description: "Marche à allure modérée.",
        frequency: "Quotidien",
        volume: "30 min",
        progression: "Maintenir",
        instructions: "Terrain varié accepté à ce stade.",
      },
      {
        id: "ex4",
        title: "Renforcement des fessiers",
        description: "Pont fessier : allongé, soulevez le bassin.",
        frequency: "4 fois/semaine",
        volume: "3 × 15 répétitions",
        progression: "Ajouter résistance (élastique) en semaine 5",
        instructions: "Serrer les fessiers en haut. Descendre lentement.",
      },
    ],
  },
};

const mockClinicians: ClinicianAccount[] = [
  {
    id: "c1",
    name: "Dr. Sophie Martin",
    email: "s.martin@centre-reeducation.fr",
    status: "active",
    patientsCount: 3,
    createdDate: "2026-01-05",
  },
  {
    id: "c2",
    name: "Dr. Jean-Luc Renard",
    email: "jl.renard@clinique-dos.fr",
    status: "active",
    patientsCount: 7,
    createdDate: "2026-01-12",
  },
  {
    id: "c3",
    name: "Dr. Amina Belkacem",
    email: "a.belkacem@reeduc-paris.fr",
    status: "disabled",
    patientsCount: 0,
    createdDate: "2026-02-01",
  },
];

const mockAuditLogs: AuditEntry[] = [
  {
    id: "au1",
    timestamp: "2026-03-06T11:02:34",
    actor: "c1",
    actorRole: "clinician",
    action: "EXPORT_REQUESTED",
    resource: "export",
    ppid: "LBP-X7K2-M9P3",
    ip: "192.168.1.45",
  },
  {
    id: "au2",
    timestamp: "2026-03-06T10:55:12",
    actor: "LBP-X7K2-M9P3",
    actorRole: "patient",
    action: "ODI_SUBMITTED",
    resource: "odi",
    ppid: "LBP-X7K2-M9P3",
    ip: "10.0.0.12",
  },
  {
    id: "au3",
    timestamp: "2026-03-06T09:41:07",
    actor: "LBP-X7K2-M9P3",
    actorRole: "patient",
    action: "SESSION_LOGGED",
    resource: "adherence",
    ppid: "LBP-X7K2-M9P3",
    ip: "10.0.0.12",
  },
  {
    id: "au4",
    timestamp: "2026-03-06T09:12:00",
    actor: "c1",
    actorRole: "clinician",
    action: "PROGRAMME_UPDATED",
    resource: "programme",
    ppid: "LBP-X7K2-M9P3",
    ip: "192.168.1.45",
  },
  {
    id: "au5",
    timestamp: "2026-03-05T16:30:22",
    actor: "admin",
    actorRole: "admin",
    action: "CLINICIAN_CREATED",
    resource: "clinician",
    ip: "10.10.0.1",
  },
  {
    id: "au6",
    timestamp: "2026-03-05T14:00:08",
    actor: "LBP-R4T9-W2Q7",
    actorRole: "patient",
    action: "NRS_SUBMITTED",
    resource: "nrs",
    ppid: "LBP-R4T9-W2Q7",
    ip: "10.0.1.88",
  },
  {
    id: "au7",
    timestamp: "2026-03-04T11:20:00",
    actor: "c1",
    actorRole: "clinician",
    action: "INVITATION_CODE_GENERATED",
    resource: "invitation",
    ip: "192.168.1.45",
  },
  {
    id: "au8",
    timestamp: "2026-03-04T08:05:51",
    actor: "LBP-X7K2-M9P3",
    actorRole: "patient",
    action: "CONSENT_ACCEPTED",
    resource: "consent",
    ppid: "LBP-X7K2-M9P3",
    ip: "10.0.0.12",
  },
];

// ─── Context ──────────────────────────────────────────────────────────────────

interface AppContextType {
  patient: PatientState;
  clinician: ClinicianState;
  admin: AdminState;
  // Patient actions
  loginPatient: (username: string) => void;
  logoutPatient: () => void;
  acceptConsent: () => void;
  addNRSEntry: (score: number) => void;
  addODIEntry: (answers: number[]) => void;
  logSession: () => void;
  linkClinician: (code: string) => boolean;
  // Clinician actions
  loginClinician: (username: string) => void;
  logoutClinician: () => void;
  generateInvitationCode: () => void;
  addExport: (ppid: string, format: "pdf" | "csv") => void;
  retryExport: (id: string) => void;
  updateProgram: (ppid: string, program: Program) => void;
  markAlertRead: (id: string) => void;
  // Admin actions
  loginAdmin: () => void;
  logoutAdmin: () => void;
  toggleClinicianStatus: (id: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [patient, setPatient] = useState<PatientState>({
    isLoggedIn: false,
    ppid: "LBP-X7K2-M9P3",
    username: "patient01",
    isLinked: true,
    linkedClinicianName: "Dr. Sophie Martin",
    consentAccepted: false,
    consentVersion: "1.2.0",
    consentDate: "2026-03-04T08:05:51",
    nrsEntries: [
      { id: "n1", date: "2026-03-06", score: 4 },
      { id: "n2", date: "2026-03-04", score: 5 },
      { id: "n3", date: "2026-03-01", score: 5 },
      { id: "n4", date: "2026-02-26", score: 6 },
      { id: "n5", date: "2026-02-23", score: 6 },
      { id: "n6", date: "2026-02-20", score: 7 },
    ],
    odiEntries: [
      {
        id: "o1",
        date: "2026-03-02",
        score: 14,
        scorePercent: 28,
        answers: [2, 1, 2, 2, 1, 1, 2, 1, 1, 1],
      },
      {
        id: "o2",
        date: "2026-02-15",
        score: 21,
        scorePercent: 42,
        answers: [3, 2, 2, 2, 2, 2, 3, 2, 2, 1],
      },
    ],
    sessions: [
      { id: "s1", date: "2026-03-06", label: "Séance du matin" },
      { id: "s2", date: "2026-03-04", label: "Séance du soir" },
      { id: "s3", date: "2026-03-02", label: "Séance du matin" },
      { id: "s4", date: "2026-02-28", label: "Séance du soir" },
      { id: "s5", date: "2026-02-25", label: "Séance du matin" },
      { id: "s6", date: "2026-02-23", label: "Séance du soir" },
      { id: "s7", date: "2026-02-20", label: "Séance du matin" },
      { id: "s8", date: "2026-02-18", label: "Séance du soir" },
    ],
  });

  const [clinician, setClinician] = useState<ClinicianState>({
    isLoggedIn: false,
    name: "Dr. Sophie Martin",
    patients: mockPatientRecords,
    alerts: mockAlerts,
    exports: mockExports,
    programs: mockPrograms,
    invitationCode: null,
    invitationExpiry: null,
  });

  const [admin, setAdmin] = useState<AdminState>({
    isLoggedIn: false,
    clinicians: mockClinicians,
    auditLogs: mockAuditLogs,
    systemHealth: {
      api: "ok",
      database: "ok",
      redis: "ok",
      celery: "degraded",
      exportStorage: "ok",
    },
  });

  const loginPatient = (_username: string) => {
    setPatient((p) => ({ ...p, isLoggedIn: true }));
  };

  const logoutPatient = () => {
    setPatient((p) => ({ ...p, isLoggedIn: false, consentAccepted: false }));
  };

  const acceptConsent = () => {
    setPatient((p) => ({ ...p, consentAccepted: true }));
  };

  const addNRSEntry = (score: number) => {
    const entry: NRSEntry = {
      id: `n${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      score,
    };
    setPatient((p) => ({ ...p, nrsEntries: [entry, ...p.nrsEntries] }));
  };

  const addODIEntry = (answers: number[]) => {
    const score = answers.reduce((a, b) => a + b, 0);
    const scorePercent = Math.round((score / 50) * 100);
    const entry: ODIEntry = {
      id: `o${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      score,
      scorePercent,
      answers,
    };
    setPatient((p) => ({ ...p, odiEntries: [entry, ...p.odiEntries] }));
  };

  const logSession = () => {
    const session: Session = {
      id: `s${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      label: "Séance enregistrée",
    };
    setPatient((p) => ({ ...p, sessions: [session, ...p.sessions] }));
  };

  const linkClinician = (code: string): boolean => {
    if (code === "INV-2026-DEMO") {
      setPatient((p) => ({
        ...p,
        isLinked: true,
        linkedClinicianName: "Dr. Sophie Martin",
      }));
      return true;
    }
    return false;
  };

  const loginClinician = (_username: string) => {
    setClinician((c) => ({ ...c, isLoggedIn: true }));
  };

  const logoutClinician = () => {
    setClinician((c) => ({ ...c, isLoggedIn: false }));
  };

  const generateInvitationCode = () => {
    const code = "INV-2026-DEMO";
    const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    setClinician((c) => ({ ...c, invitationCode: code, invitationExpiry: expiry }));
  };

  const addExport = (ppid: string, format: "pdf" | "csv") => {
    const job: ExportJob = {
      id: `e${Date.now()}`,
      ppid,
      label: `${format === "pdf" ? "Rapport PDF" : "Export CSV"} — ${ppid === "all" ? "Tous les patients" : ppid}`,
      format,
      requestDate: new Date().toISOString(),
      status: "queued",
    };
    setClinician((c) => ({ ...c, exports: [job, ...c.exports] }));
  };

  const retryExport = (id: string) => {
    setClinician((c) => ({
      ...c,
      exports: c.exports.map((e) =>
        e.id === id ? { ...e, status: "queued" } : e
      ),
    }));
  };

  const updateProgram = (ppid: string, program: Program) => {
    setClinician((c) => ({
      ...c,
      programs: { ...c.programs, [ppid]: program },
    }));
  };

  const markAlertRead = (id: string) => {
    setClinician((c) => ({
      ...c,
      alerts: c.alerts.map((a) => (a.id === id ? { ...a, read: true } : a)),
    }));
  };

  const loginAdmin = () => {
    setAdmin((a) => ({ ...a, isLoggedIn: true }));
  };

  const logoutAdmin = () => {
    setAdmin((a) => ({ ...a, isLoggedIn: false }));
  };

  const toggleClinicianStatus = (id: string) => {
    setAdmin((a) => ({
      ...a,
      clinicians: a.clinicians.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "active" ? "disabled" : "active" }
          : c
      ),
    }));
  };

  return (
    <AppContext.Provider
      value={{
        patient,
        clinician,
        admin,
        loginPatient,
        logoutPatient,
        acceptConsent,
        addNRSEntry,
        addODIEntry,
        logSession,
        linkClinician,
        loginClinician,
        logoutClinician,
        generateInvitationCode,
        addExport,
        retryExport,
        updateProgram,
        markAlertRead,
        loginAdmin,
        logoutAdmin,
        toggleClinicianStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
