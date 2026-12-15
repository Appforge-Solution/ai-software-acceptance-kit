import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve(import.meta.dirname, "..", "..");
export const LOCALES = ["en", "hu", "de"];

const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));

export const checklist = readJson("data/acceptance-checklist.json");
export const fde = readJson("data/fde-decision-table.json");
export const workbookLabels = readJson("data/workbook-labels.json");

/** Strings used only by the Markdown templates and the workbook chrome. */
export const UI = {
  en: {
    checklistTitle: "AI & software acceptance checklist (26 checks)",
    checklistIntro:
      "Run these 26 checks on your internal team or any supplier before you sign, before go-live and before the final milestone payment. Mark each check Pass, Needs Fix, Blocker, Open or N/A and record the evidence.",
    project: "Project",
    projectFields: ["Project / system", "Vendor / team", "Audit stage", "Business owner", "Reviewer", "Date"],
    how: "How to verify",
    expected: "Expected proof",
    warning: "Warning sign",
    references: "References",
    scoring: "Scoring sheet",
    gate: "Go / Hold / No-Go gate",
    statusCol: "Status",
    ownerCol: "Owner",
    dueCol: "Due",
    evidenceCol: "Evidence",
    priorityCol: "Priority",
    checkCol: "Check",
    legend: "Status values",
    sources: "Sources",
    worksheetTitle: "FDE on-site specification worksheet",
    worksheetFields: ["Project / system", "Site / location", "Client sign-off owner", "Engineer", "On-site dates"],
    decisionTable: "Decision table",
    sampleRules: "Sample rules",
    yourRules: "Your rules",
    preparation: "Preparation",
    agreementIntro: "Template only. Have it reviewed by counsel before use.",
    parties: "Parties",
    partyFields: ["Client", "Supplier", "Engineer(s) on site", "Start date", "End date"],
    confirmed: "Confirmed",
    notes: "Notes",
    signatures: "Signatures",
    signFields: ["Client (name, role, date)", "Supplier (name, role, date)"],
    yes: "Yes",
    no: "No",
    sample: "Sample",
    controlLegend: "Allowed: the system may do this automatically. Guarded: the system blocks it, or it needs a named approver.",
  },
  hu: {
    checklistTitle: "AI- és szoftverprojektek átvételi ellenőrzőlistája (26 pont)",
    checklistIntro:
      "Futtasd le ezt a 26 próbát a belső csapatodon vagy bármely beszállítón szerződéskötés, élesítés és a végső mérföldkő kifizetése előtt. Minden pontnál jelöld az állapotot (Megfelelt, Javítandó, Blokkoló, Nyitott, Nem releváns), és rögzítsd a bizonyítékot.",
    project: "Projekt",
    projectFields: ["Projekt / rendszer", "Beszállító / csapat", "Audit fázisa", "Üzleti tulajdonos", "Ellenőrző", "Dátum"],
    how: "Hogyan teszteld",
    expected: "Elvárt bizonyíték",
    warning: "Piros zászló",
    references: "Hivatkozások",
    scoring: "Pontozólap",
    gate: "Go / Várakozás / No-Go kapu",
    statusCol: "Állapot",
    ownerCol: "Felelős",
    dueCol: "Határidő",
    evidenceCol: "Bizonyíték",
    priorityCol: "Prioritás",
    checkCol: "Ellenőrzési pont",
    legend: "Állapotok",
    sources: "Források",
    worksheetTitle: "Helyszíni (FDE) specifikációs munkalap",
    worksheetFields: ["Projekt / rendszer", "Telephely / helyszín", "Megrendelői jóváhagyó", "Fejlesztő", "Helyszíni napok"],
    decisionTable: "Döntési tábla",
    sampleRules: "Mintaszabályok",
    yourRules: "Saját szabályok",
    preparation: "Előkészítés",
    agreementIntro: "Csak sablon. Használat előtt jogásszal ellenőriztesd.",
    parties: "Felek",
    partyFields: ["Megrendelő", "Szállító", "Helyszíni fejlesztő(k)", "Kezdés", "Befejezés"],
    confirmed: "Megerősítve",
    notes: "Megjegyzés",
    signatures: "Aláírások",
    signFields: ["Megrendelő (név, beosztás, dátum)", "Szállító (név, beosztás, dátum)"],
    yes: "Igen",
    no: "Nem",
    sample: "Minta",
    controlLegend: "Engedélyezett: a rendszer automatikusan elvégezheti. Védett: a rendszer blokkolja, vagy kijelölt jóváhagyó kell hozzá.",
  },
  de: {
    checklistTitle: "Abnahme-Checkliste für KI- und Softwareprojekte (26 Punkte)",
    checklistIntro:
      "Prüfen Sie Ihr internes Team oder jeden Anbieter mit diesen 26 Punkten vor Vertragsabschluss, vor dem Go-Live und vor der Schlusszahlung. Markieren Sie jeden Punkt als Bestanden, Nachbessern, Blocker, Offen oder N/A und dokumentieren Sie den Nachweis.",
    project: "Projekt",
    projectFields: ["Projekt / System", "Anbieter / Team", "Prüfphase", "Fachverantwortlich", "Prüfer", "Datum"],
    how: "So prüfen Sie es",
    expected: "Erwarteter Nachweis",
    warning: "Warnsignal",
    references: "Referenzen",
    scoring: "Bewertungsbogen",
    gate: "Go / Warten / No-Go-Gate",
    statusCol: "Status",
    ownerCol: "Verantwortlich",
    dueCol: "Termin",
    evidenceCol: "Nachweis",
    priorityCol: "Priorität",
    checkCol: "Prüfpunkt",
    legend: "Statuswerte",
    sources: "Quellen",
    worksheetTitle: "FDE-Arbeitsblatt für die Vor-Ort-Spezifikation",
    worksheetFields: ["Projekt / System", "Standort", "Freigabe beim Auftraggeber", "Entwickler", "Vor-Ort-Tage"],
    decisionTable: "Entscheidungstabelle",
    sampleRules: "Beispielregeln",
    yourRules: "Ihre Regeln",
    preparation: "Vorbereitung",
    agreementIntro: "Nur eine Vorlage. Vor der Verwendung rechtlich prüfen lassen.",
    parties: "Parteien",
    partyFields: ["Auftraggeber", "Auftragnehmer", "Entwickler vor Ort", "Beginn", "Ende"],
    confirmed: "Bestätigt",
    notes: "Notiz",
    signatures: "Unterschriften",
    signFields: ["Auftraggeber (Name, Funktion, Datum)", "Auftragnehmer (Name, Funktion, Datum)"],
    yes: "Ja",
    no: "Nein",
    sample: "Beispiel",
    controlLegend: "Erlaubt: Das System darf es automatisch ausführen. Abgesichert: Das System blockiert es, oder es braucht eine benannte Freigabe.",
  },
};


/**
 * Same decision rule as the workbook's Summary sheet.
 * `statuses` maps item id -> "pass" | "fix" | "blocker" | "open" | "na" (missing = open).
 */
export function evaluateGate(statuses = {}) {
  const items = checklist.items;
  const status = (id) => statuses[id] ?? "open";
  const applicable = items.filter((i) => status(i.id) !== "na");
  const passed = applicable.filter((i) => status(i.id) === "pass").length;
  const blockers = items.filter((i) => status(i.id) === "blocker").length;
  const mustOpen = items.filter((i) => i.priority === "must" && !["pass", "na"].includes(status(i.id))).length;
  const readiness = applicable.length === 0 ? 0 : passed / applicable.length;
  let verdict;
  if (blockers > 0) verdict = "no-go";
  else if (mustOpen > 0 || readiness < checklist.gate.readinessThreshold) verdict = "hold";
  else verdict = "go";
  return { verdict, readiness, passed, applicable: applicable.length, blockers, mustOpen };
}
