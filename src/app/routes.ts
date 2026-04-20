import { createBrowserRouter, redirect } from "react-router";

// Layouts
import { PatientLayout } from "./components/layouts/PatientLayout";
import { ClinicianLayout } from "./components/layouts/ClinicianLayout";
import { AdminLayout } from "./components/layouts/AdminLayout";

// Patient standalone pages
import { CreerCompte } from "./pages/patient/CreerCompte";
import { Connexion } from "./pages/patient/Connexion";
import { Consentement } from "./pages/patient/Consentement";

// Patient main pages (with layout)
import { Accueil } from "./pages/patient/Accueil";
import { NRS } from "./pages/patient/NRS";
import { ODI } from "./pages/patient/ODI";
import { Programme } from "./pages/patient/Programme";
import { Adherence } from "./pages/patient/Adherence";
import { LierClinician } from "./pages/patient/LierClinician";
import { MonPPID } from "./pages/patient/MonPPID";
import { Aide } from "./pages/patient/Aide";

// Clinician pages
import { ConnexionClinician } from "./pages/clinician/ConnexionClinician";
import { Patients } from "./pages/clinician/Patients";
import { DetailsPPID } from "./pages/clinician/DetailsPPID";
import { EditeurProgramme } from "./pages/clinician/EditeurProgramme";
import { Alertes } from "./pages/clinician/Alertes";
import { Exports } from "./pages/clinician/Exports";
import { Parametres } from "./pages/clinician/Parametres";

// Admin pages
import { ConnexionAdmin } from "./pages/admin/ConnexionAdmin";
import { ComptesClinicians } from "./pages/admin/ComptesClinicians";
import { SanteSysteme } from "./pages/admin/SanteSysteme";
import { AuditViewer } from "./pages/admin/AuditViewer";

export const router = createBrowserRouter([
  {
    path: "/",
    loader: () => redirect("/patient/connexion"),
  },
  // Patient standalone
  { path: "/patient/creer-compte", Component: CreerCompte },
  { path: "/patient/connexion", Component: Connexion },
  { path: "/patient/consentement", Component: Consentement },
  // Patient with bottom tabs
  {
    path: "/patient",
    Component: PatientLayout,
    children: [
      { path: "accueil", Component: Accueil },
      { path: "nrs", Component: NRS },
      { path: "odi", Component: ODI },
      { path: "programme", Component: Programme },
      { path: "adherence", Component: Adherence },
      { path: "lier-clinicien", Component: LierClinician },
      { path: "mon-ppid", Component: MonPPID },
      { path: "aide", Component: Aide },
    ],
  },
  // Clinician standalone
  { path: "/clinicien/connexion", Component: ConnexionClinician },
  // Clinician with sidebar
  {
    path: "/clinicien",
    Component: ClinicianLayout,
    children: [
      { path: "patients", Component: Patients },
      { path: "patient/:ppid", Component: DetailsPPID },
      { path: "programme/:ppid", Component: EditeurProgramme },
      { path: "alertes", Component: Alertes },
      { path: "exports", Component: Exports },
      { path: "parametres", Component: Parametres },
    ],
  },
  // Admin standalone
  { path: "/admin/connexion", Component: ConnexionAdmin },
  // Admin with sidebar
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { path: "cliniciens", Component: ComptesClinicians },
      { path: "sante", Component: SanteSysteme },
      { path: "audit", Component: AuditViewer },
    ],
  },
]);
