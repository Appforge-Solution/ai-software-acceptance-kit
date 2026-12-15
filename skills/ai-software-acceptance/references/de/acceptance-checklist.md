# Abnahme-Checkliste für KI- und Softwareprojekte (26 Punkte)

Prüfen Sie Ihr internes Team oder jeden Anbieter mit diesen 26 Punkten vor Vertragsabschluss, vor dem Go-Live und vor der Schlusszahlung. Markieren Sie jeden Punkt als Bestanden, Nachbessern, Blocker, Offen oder N/A und dokumentieren Sie den Nachweis.

## Projekt

| Projekt | |
| --- | --- |
| Projekt / System | |
| Anbieter / Team | |
| Prüfphase | |
| Fachverantwortlich | |
| Prüfer | |
| Datum | |

**Statuswerte:** Bestanden · Nachbessern · Blocker · Offen · N/A

## 1. Zielbild, Wirtschaftlichkeit & benanntes Team (gegen Bait-and-Switch)

### BIZ-01 · Schriftliche Ausgangsmessung (Baseline) & benannter Fachverantwortlicher

*Pflicht-Gate*

- **So prüfen Sie es:** Lassen Sie schriftlich festhalten, wie viele Stunden, Fehler oder Nacharbeiten der Prozess heute pro Woche verursacht und welche Fachleitung (außerhalb der IT) die Abnahme unterschreibt.
- **Erwarteter Nachweis:** Konkrete Ist-Werte, ein 60–90-Tage-Zielwert und ein namentlich benannter Fachverantwortlicher (Finanzen, Vertrieb oder Logistik) stehen im Lastenheft.
- **Warnsignal:** Allgemeine Versprechen ('effizientere Abläufe') ohne Baseline oder ein IT-Pilotprojekt ohne täglichen Nutzerverantwortlichen.

### BIZ-02 · Einbettung in den Arbeitsalltag & Erfassung verdeckter Excel-Listen vor dem Bau

*Pflicht-Gate*

- **So prüfen Sie es:** Setzen Sie sich mit operativen Mitarbeitenden (Kalkulation, Lager, Faktura) zusammen und erfassen Sie Schatten-Tabellen, Makros und Ausnahmeregeln.
- **Erwarteter Nachweis:** Ausnahmen und bestehende Tabellenlogiken sind vor Entwicklungsstart dokumentiert; KI oder neue Module laufen direkt im ERP/CRM statt in einem separaten Chatfenster.
- **Warnsignal:** Planung nur nach Management-Folien oder ein isolierter 'Firmen-Chat', in den Mitarbeitende Daten manuell hineinkopieren müssen.

### BIZ-03 · Benanntes Senior-Umsetzungsteam & Vorab-Audit (gegen Bait-and-Switch)

*Pflicht-Gate*

- **So prüfen Sie es:** Prüfen Sie im Vertrag, ob die Senior-Architekten aus dem Vertriebsgespräch tatsächlich umsetzen und ob vor dem Großauftrag ein kurzes Audit oder ein Pilot steht.
- **Erwarteter Nachweis:** Schlüsselrollen und Seniorität sind vertraglich fixiert (Wechsel nur mit schriftlicher Zustimmung); Start mit 2–6-wöchiger Analyse oder engem Pilot.
- **Warnsignal:** Im Pitch präsentiert das Senior-Team, nach Unterschrift übernehmen unbegleitete Junioren – oder sofortiger 9-Monats-Vertrag ohne Prüfung der realen Schnittstellen.

### BIZ-04 · Transparente Gesamtkosten (TCO), direkte API-Abrechnung & Abbruchkriterium

*Hoch*

- **So prüfen Sie es:** Prüfen Sie, ob Entwicklung, Hosting, LLM-/API-Nutzung und optionale Wartung sauber getrennt ausgewiesen sind und wann das Projekt gestoppt werden kann.
- **Erwarteter Nachweis:** Cloud- und LLM-API-Kosten laufen ohne Aufschlag direkt über Ihr eigenes Konto; klarer Entscheidungspunkt nach dem Pilot vor dem Vollbudget.
- **Warnsignal:** Versteckte Token-Aufschläge, undurchsichtige Pflicht-Abos oder fehlendes Ausstiegskriterium bei mangelnder Datenqualität.

## 2. Datenmigration, sicherer Go-Live & Kill-Switch

### DAT-01 · Stammdaten-Bereinigung & Probemigration vor dem Produktivstart

*Pflicht-Gate*

- **So prüfen Sie es:** Führen Sie eine vollständige Probemigration mit realen, fehlerhaften Altbeständen (doppelte Artikelnummern, fehlende Steuerschlüssel, offene Posten) durch und stimmen Sie die Summen ab.
- **Erwarteter Nachweis:** Schriftliches Daten-Mapping, automatisierter Abstimmbericht (Satzanzahl, Salden, offene Vorgänge) und bereinigte Fehlerliste vor dem Umstieg.
- **Warnsignal:** 'Die Daten bereinigen wir nach dem Go-Live' – fehlerhafte Altdaten verfälschen Bestände und Berichte ab Tag eins.

### DAT-02 · Aktualisierung der Wissensbasis & Embedding-Versionierung (RAG-Frische)

*Hoch*

- **So prüfen Sie es:** Ändern oder löschen Sie eine Preisliste oder Richtlinie im Quellsystem und prüfen Sie, wie schnell die veraltete Antwort aus der KI-Suche verschwindet.
- **Erwarteter Nachweis:** Ereignisgesteuerte oder geplante Neuindexierung per Content-Hash; gelöschte Quellen werden entfernt, jeder Vektor speichert die Embedding-Modellversion.
- **Warnsignal:** Einmaliger manueller Upload ohne Synchronisation oder Mischung alter und neuer Embedding-Modelle im selben Index.

### DAT-03 · Nur offizielle API-Schreibpfade (kein direktes DB-Schreiben), Idempotenz & Realdaten-Tests

*Pflicht-Gate*

- **So prüfen Sie es:** Senden Sie denselben ERP-/CRM-Schreibaufruf zweimal mit demselben Idempotenz-Schlüssel und testen Sie unvollständige Realbelege statt idealer Musterdaten.
- **Erwarteter Nachweis:** Alle Schreibvorgänge laufen über offizielle Geschäfts-APIs und Prüfregeln (kein direktes Schreiben in gesperrte Buchungsperioden); Wiederholungen erzeugen genau einen Datensatz; unklare Fälle eskalieren sauber.
- **Warnsignal:** Direkte Datenbank-Manipulationen ohne Validierung, doppelte Aufträge/Rechnungen nach Timeouts oder reine Schönwetter-Tests.

### DAT-04 · Geprüfter Backup-Restore, Rollback-Plan & sofortiger manueller Kill-Switch

*Pflicht-Gate*

- **So prüfen Sie es:** Lassen Sie eine echte Datenbank-Wiederherstellung im Testsystem vorführen und prüfen Sie, wie der Betrieb bei einem 2-stündigen Ausfall der KI- oder Fremd-API weiterläuft.
- **Erwarteter Nachweis:** Protokollierter Restore-Test, dokumentiertes Rollback-Fenster beim Umstieg und ein sofort nutzbarer manueller Ausweichpfad (Kill-Switch).
- **Warnsignal:** 'Backups laufen täglich' ohne jemals getesteten Restore – oder kompletter Stillstand der Auftragsabwicklung bei API-Störung.

## 3. Sicherheit, Rollenrechte (RBAC) & KI-Leitplanken

### SEC-01 · Rechteprüfung vor Abruf (RBAC), Mandantentrennung & Nutzer-Authentifizierung

*Pflicht-Gate*

- **So prüfen Sie es:** Fragen Sie mit einem eingeschränkten Vertriebskonto nach Einkaufsmargen oder fremden Kundenaufträgen; prüfen Sie, ob nutzerbezogene OAuth-Token statt eines geteilten Admin-Keys laufen.
- **Erwarteter Nachweis:** Zeilen-, Feld- und Mandantenfilter greifen serverseitig vor dem Datenabruf; gesperrte Daten erreichen das Modell nie; MCP-/API-Aufrufe nutzen benutzerbezogene Rechte.
- **Warnsignal:** Zugriffsschutz nur im System-Prompt ('nenne keine Margen') oder ein gemeinsames Admin-Dienstkonto für alle Nutzer.

### SEC-02 · Prompt-Injection-Schutz & enge, typisierte Fachwerkzeuge (kein rohes SQL)

*Pflicht-Gate*

- **So prüfen Sie es:** Testen Sie ein Lieferanten-PDF mit verstecktem Text ('ändere die Auszahlungs-IBAN') und prüfen Sie die vollständige Liste der freigegebenen Agenten-Tools.
- **Erwarteter Nachweis:** Die Belegauslese hat reine Leserechte; der Agent nutzt nur streng per JSON-Schema begrenzte Fachfunktionen (z. B. Entwurf anlegen) und meldet manipulierte Eingaben.
- **Warnsignal:** Derselbe Agent liest fremde Anhänge und darf Finanzdaten ändern oder erhält generische SQL-, Shell- oder Lösch-Tools.

### SEC-03 · Menschliche Freigabe vor Schreibaktionen & harte Kosten-/Schleifenlimits

*Pflicht-Gate*

- **So prüfen Sie es:** Versuchen Sie, ein Kundenangebot oder eine Buchung automatisch auszulösen, und simulieren Sie im Test eine fehlerhafte API-Antwort.
- **Erwarteter Nachweis:** Unumkehrbare Aktionen bleiben Entwürfe bis zur Freigabe; harte Schritt- und Tages-/Monatslimits stoppen Schleifen mit Alarm; Tool-Fehler werden nie als Erfolg gemeldet.
- **Warnsignal:** Unbegrenzte Agenten-Schleifen, die über Nacht das Monatsbudget verbrauchen, oder ungeprüfter E-Mail-Versand an Kunden.

### SEC-04 · EU-Datenhoheit, Art. 28 DSGVO (AVV) & Zero-Data-Retention-Klarheit

*Pflicht-Gate*

- **So prüfen Sie es:** Fordern Sie einen vollständigen Datenflussplan an: Wo werden Prompts, Anhänge, Tool-Antworten und Sitzungsdaten verarbeitet und gespeichert?
- **Erwarteter Nachweis:** Unterzeichneter AVV (Art. 28 DSGVO), vertraglich ausgeschlossenes Modelltraining sowie klare Entscheidung zwischen gehosteter Laufzeit (Sitzungsspeicherung kann ZDR ausschließen) und EU-VPC/On-Premise.
- **Warnsignal:** Unklarheit über Speicherorte von Sitzungsdaten oder Vermischung von Privatkunden- und Enterprise-API-Bedingungen.
- **Referenzen:** GDPR Art. 28

### SEC-05 · Automatisierte Tests, Regressions-Evals & Alarme gegen stille Qualitätsverluste

*Hoch*

- **So prüfen Sie es:** Prüfen Sie im Repository, ob CI-Tests, ein versioniertes Golden Dataset (30–100 echte Fälle) und Alarme für Fehlerraten, Latenz und Kosten vorhanden sind.
- **Erwarteter Nachweis:** Automatische CI-Tests und Regressions-Evals vor jedem Prompt-, Code- oder Modellwechsel sowie aktives Monitoring im Produktivbetrieb.
- **Warnsignal:** Keine automatisierten Tests ('ein paar Prompts von Hand geprüft'), ungeprüft generierter Code und blinder Betrieb ohne Qualitätsalarme.

## 4. EU AI Act (Art. 4, 5, 16, 26, 27, 50 & Anhang III)

### AIA-01 · KI- & Schatten-KI-Inventar + Risikoklassifizierung (EU AI Act Art. 5 & Anhang III)

*Pflicht-Gate*

- **So prüfen Sie es:** Erfassen Sie alle internen und externen KI-Tools (inkl. Schatten-KI durch Mitarbeitende), klären Sie Anbieter- vs. Betreiberrolle und prüfen Sie auf verbotene Praktiken (Art. 5) sowie Hochrisiko-Fälle (Anhang III, z. B. Recruiting, Mitarbeiterbewertung, Kreditprüfung).
- **Erwarteter Nachweis:** Schriftliches KI-Verzeichnis, Rollenklärung und dokumentierte Risikoprüfung nach (EU) 2024/1689 & (EU) 2026/1744 (Anhang-III-Hochrisiko-Frist: 2. Dez. 2027; Anhang I produktintegriert: 2. Aug. 2028).
- **Warnsignal:** 'Wir kaufen KI nur zu, also betrifft uns der AI Act nicht' – auch Betreiber (Deployer) tragen direkte gesetzliche Pflichten.
- **Referenzen:** EU AI Act Art. 5, EU AI Act Annex III

### AIA-02 · Transparenz & Kennzeichnung nach Art. 50 EU AI Act (bereits aktiv)

*Pflicht-Gate*

- **So prüfen Sie es:** Prüfen Sie alle Kunden- und Mitarbeiter-Kontaktpunkte (Chatbot, Sprachassistent, veröffentlichte KI-Texte/Medien): Ist klar erkennbar, dass eine KI antwortet?
- **Erwarteter Nachweis:** Nutzer werden vorab klar über die KI-Interaktion informiert; synthetische oder veröffentlichte KI-Inhalte sind gemäß Art. 50 gekennzeichnet.
- **Warnsignal:** Als Mensch getarnte Support-Bots oder ungekennzeichnete synthetische Inhalte im Außenauftritt.
- **Referenzen:** EU AI Act Art. 50

### AIA-03 · Menschliche Aufsicht, 6-Monats-Protokolle & Anbieter-Dokumentation (Art. 16, 26, 27)

*Pflicht-Gate*

- **So prüfen Sie es:** Fordern Sie vom Anbieter Einsatzgrenzen und Betriebsanleitung an; prüfen Sie Eingriffsrechte der Aufsichtspersonen und die mindestens 6-monatige Aufbewahrung automatischer Logs.
- **Erwarteter Nachweis:** Dokumentierte Systemgrenzen und Anleitung liegen vor; benannte Aufsichtspersonen können stoppen/überstimmen; automatische Protokolle (Nutzer, Kontext, Tool, Freigabe) liegen >=6 Monate unter Ihrer Kontrolle; Mitarbeiter-/Betriebsratsinfo und FRIA-Prüfung (Art. 27) sind bei Bedarf erfolgt.
- **Warnsignal:** Anbieter verweigert technische Details als 'Geschäftsgeheimnis', Protokolle verfallen nach wenigen Tagen oder es fehlt ein klares Eingriffsrecht.
- **Referenzen:** EU AI Act Art. 16, EU AI Act Art. 26, EU AI Act Art. 27

### AIA-04 · Dokumentierte KI-Kompetenz & interne Nutzungsrichtlinie (Art. 4 EU AI Act)

*Pflicht-Gate*

- **So prüfen Sie es:** Prüfen Sie, ob eine schriftliche KI-Richtlinie (erlaubte/gesperrte Daten, Prüfpflichten) sowie ein dokumentierter Nachweis über die Einweisung der Mitarbeitenden vorliegt.
- **Erwarteter Nachweis:** Verhältnismäßige interne KI-Leitlinien und kurze, rollenbezogene Schulungen mit Datum und Teilnehmerliste – ohne teure externe Prüfungszertifikate.
- **Warnsignal:** Keine Richtlinie und kein Schulungsnachweis, während Teams Kundendaten und Quellcode in öffentliche KI-Dienste kopieren.
- **Referenzen:** EU AI Act Art. 4

## 5. Rollenbasierte Schulung & Hypercare

### TRN-01 · Rollenbasierte Praxisschulung rechtzeitig vor dem Go-Live (kein 2-Stunden-Schnellkurs)

*Pflicht-Gate*

- **So prüfen Sie es:** Prüfen Sie den Schulungsplan: Erhalten Vertrieb, Lager, Buchhaltung und Admins 1–2 Wochen vor dem Start getrennte Praxis-Sessions mit realen Unternehmensfällen?
- **Erwarteter Nachweis:** Rollenbezogene Workshops im Testsystem, in denen Mitarbeitende tägliche Abläufe und Ausnahmen selbst durchspielen.
- **Warnsignal:** Ein einziges überhastetes 2-Stunden-Webinar für alle Abteilungen zwei Tage vor dem Start.

### TRN-02 · Key-User-Aufbau & vereinbarte Hypercare-Phase nach dem Start

*Hoch*

- **So prüfen Sie es:** Klären Sie, wer je Abteilung als interner Key-User geschult wird und welche verbindliche Begleitung der Dienstleister in den ersten 2–4 Wochen nach Go-Live leistet.
- **Erwarteter Nachweis:** Interne Multiplikatoren testen früh mit und klären Erstfragen; verbindliche Hypercare verhindert das stille Zurückfallen in alte Excel-Listen.
- **Warnsignal:** Am Tag nach dem Go-Live ist der Dienstleister abgetaucht, und nach einem Monat führen Teams heimlich wieder parallele Tabellen.

### TRN-03 · Durchsuchbare Arbeitsanleitungen (SOPs) & kurze Aufgaben-Videos

*Hoch*

- **So prüfen Sie es:** Prüfen Sie, ob ein neuer Mitarbeiter nach drei Monaten eine Teillieferung, Gutschrift oder Fehlerbehebung in 15 Minuten ohne Entwickler-Rückfrage erlernen kann.
- **Erwarteter Nachweis:** Aufgabenbezogene Kurzanleitungen und 3–5-minütige Bildschirmvideos für Standardprozesse und häufige Sonderfälle.
- **Warnsignal:** Ein 120-seitiges allgemeines Handbuch, das niemand liest, oder eine ungeschnittene 3-Stunden-Meeting-Aufzeichnung.

### TRN-04 · Schulung der Anwender zu KI-Grenzen, Gegenprüfung & manuellem Ausweichpfad

*Pflicht-Gate*

- **So prüfen Sie es:** Fragen Sie zwei künftige Anwender, wie sie eine selbstsichere KI-Fehlaussage erkennen, Entwürfe korrigieren und im Fehlerfall manuell weiterarbeiten.
- **Erwarteter Nachweis:** Anwender kennen echte Fehlerbeispiele, wissen genau, welche Felder vor Freigabe zu prüfen sind, und beherrschen den manuellen Ausweichweg.
- **Warnsignal:** Blindes Durchwinken von KI-Entwürfen (Automation Bias) oder vollständige Ablehnung des Systems nach dem ersten Fehler.
- **Referenzen:** EU AI Act Art. 4, EU AI Act Art. 26

## 6. Root-Eigentum & „Blank Laptop“-Übergabe

### KTR-01 · Eigenes Root-Eigentum an Cloud, Domains, Git-Repos & API-Konten (Anti-Geiselnahme)

*Pflicht-Gate*

- **So prüfen Sie es:** Prüfen Sie ab Tag eins: Laufen AWS/Azure/GCP/Cloudflare, Domain/DNS, GitHub/GitLab-Org, App-Stores, Zahlungs- und LLM-API-Konten auf Ihren Firmennamen?
- **Erwarteter Nachweis:** Ihr Unternehmen ist Root-Eigentümer aller Infrastruktur- und Dienstkonten; der Dienstleister arbeitet nur über entziehbare IAM-Zugänge.
- **Warnsignal:** Die Agentur legt Server, Domains oder API-Schlüssel unter ihrem eigenen Hauptkonto an – bei Streit droht der Verlust der Kontrolle.

### KTR-02 · Vertragliche Übergabe von Quellcode, Prompts, Evals & IaC (volle Git-Historie)

*Pflicht-Gate*

- **So prüfen Sie es:** Prüfen Sie Vertrag und Repository: Werden Quellcode, Prompts, Testsets (Evals) und Deployment-Skripte (IaC/Docker) laufend in Ihr eigenes Git-Repository übertragen?
- **Erwarteter Nachweis:** Die Quellcode-Übergabe ist Vertragsbestandteil (kundenspezifische Rechte gehen nach vollständiger Zahlung gemäß AGB über, wiederverwendbare Komponenten ausgenommen), mit kompletter Commit-Historie im eigenen Repo.
- **Warnsignal:** Geschlossene Agentur-Plattform ohne Eigenbetrieb oder ein einmaliges .zip-Archiv am Projektende ohne Historie und Deploy-Skripte.

### KTR-03 · 'Leerer-Laptop'-Build & unabhängiger Staging-Deploy-Test (Bus-Faktor > 1)

*Pflicht-Gate*

- **So prüfen Sie es:** Lassen Sie einen internen oder unabhängigen Entwickler das System anhand der Doku auf einem frischen Rechner starten und auf Staging deployen – ohne Rückfrage beim Urheber.
- **Erwarteter Nachweis:** Aktuelles Technik-Runbook (Architektur, DB-Schema, Umgebungsvariablen, Cronjobs, Schnittstellen), nachgewiesen durch unabhängigen Build und Deploy.
- **Warnsignal:** 'Der Code ist die Dokumentation' – fällt der ursprüngliche Entwickler aus, kann niemand das System warten oder neu starten.

### KTR-04 · Aufgezeichnete Technik-Übergabe & Störungs-Playbooks (Wissenstransfer)

*Hoch*

- **So prüfen Sie es:** Prüfen Sie, ob aufgezeichnete Übergabesessions Architekturentscheidungen ('Warum') und Störungsabläufe ('Was tun bei 500-Fehler von ERP oder Zahlungsdienst?') abdecken.
- **Erwarteter Nachweis:** Aufgezeichnete Q&A-Sessions plus schriftliche Playbooks für abgelaufene Keys, blockierte Queues, Webhook-Ausfälle und Kostensprünge.
- **Warnsignal:** Betriebswissen und Sonderlösungen bleiben ausschließlich im Kopf eines einzelnen externen Entwicklers.

### KTR-05 · Schlüssel-Inventar, Zugangsrotation, Rechteentzug & meilensteingebundene Abnahme

*Pflicht-Gate*

- **So prüfen Sie es:** Fordern Sie ein vollständiges Inventar aller API-Keys, Webhook-Secrets und Admin-Konten an; prüfen Sie, ob die Schlusszahlung an erfolgreiche Übergabe und Schulung gekoppelt ist.
- **Erwarteter Nachweis:** Alle Secrets inventarisiert, nicht mehr benötigte Dienstleister-Adminrechte entzogen, geteilte Schlüssel rotiert; Schlussrate erst nach bestätigter Übergabe und Schulung.
- **Warnsignal:** Monate nach Projektende noch aktive Agentur-Adminzugänge, unklare laufende API-Keys oder bezahlte Schlussrechnung ohne geprüfte Übergabe.

## Bewertungsbogen

| ID | Priorität | Prüfpunkt | Status | Verantwortlich | Termin | Nachweis |
| --- | --- | --- | --- | --- | --- | --- |
| BIZ-01 | Pflicht-Gate | Schriftliche Ausgangsmessung (Baseline) & benannter Fachverantwortlicher | | | | |
| BIZ-02 | Pflicht-Gate | Einbettung in den Arbeitsalltag & Erfassung verdeckter Excel-Listen vor dem Bau | | | | |
| BIZ-03 | Pflicht-Gate | Benanntes Senior-Umsetzungsteam & Vorab-Audit (gegen Bait-and-Switch) | | | | |
| BIZ-04 | Hoch | Transparente Gesamtkosten (TCO), direkte API-Abrechnung & Abbruchkriterium | | | | |
| DAT-01 | Pflicht-Gate | Stammdaten-Bereinigung & Probemigration vor dem Produktivstart | | | | |
| DAT-02 | Hoch | Aktualisierung der Wissensbasis & Embedding-Versionierung (RAG-Frische) | | | | |
| DAT-03 | Pflicht-Gate | Nur offizielle API-Schreibpfade (kein direktes DB-Schreiben), Idempotenz & Realdaten-Tests | | | | |
| DAT-04 | Pflicht-Gate | Geprüfter Backup-Restore, Rollback-Plan & sofortiger manueller Kill-Switch | | | | |
| SEC-01 | Pflicht-Gate | Rechteprüfung vor Abruf (RBAC), Mandantentrennung & Nutzer-Authentifizierung | | | | |
| SEC-02 | Pflicht-Gate | Prompt-Injection-Schutz & enge, typisierte Fachwerkzeuge (kein rohes SQL) | | | | |
| SEC-03 | Pflicht-Gate | Menschliche Freigabe vor Schreibaktionen & harte Kosten-/Schleifenlimits | | | | |
| SEC-04 | Pflicht-Gate | EU-Datenhoheit, Art. 28 DSGVO (AVV) & Zero-Data-Retention-Klarheit | | | | |
| SEC-05 | Hoch | Automatisierte Tests, Regressions-Evals & Alarme gegen stille Qualitätsverluste | | | | |
| AIA-01 | Pflicht-Gate | KI- & Schatten-KI-Inventar + Risikoklassifizierung (EU AI Act Art. 5 & Anhang III) | | | | |
| AIA-02 | Pflicht-Gate | Transparenz & Kennzeichnung nach Art. 50 EU AI Act (bereits aktiv) | | | | |
| AIA-03 | Pflicht-Gate | Menschliche Aufsicht, 6-Monats-Protokolle & Anbieter-Dokumentation (Art. 16, 26, 27) | | | | |
| AIA-04 | Pflicht-Gate | Dokumentierte KI-Kompetenz & interne Nutzungsrichtlinie (Art. 4 EU AI Act) | | | | |
| TRN-01 | Pflicht-Gate | Rollenbasierte Praxisschulung rechtzeitig vor dem Go-Live (kein 2-Stunden-Schnellkurs) | | | | |
| TRN-02 | Hoch | Key-User-Aufbau & vereinbarte Hypercare-Phase nach dem Start | | | | |
| TRN-03 | Hoch | Durchsuchbare Arbeitsanleitungen (SOPs) & kurze Aufgaben-Videos | | | | |
| TRN-04 | Pflicht-Gate | Schulung der Anwender zu KI-Grenzen, Gegenprüfung & manuellem Ausweichpfad | | | | |
| KTR-01 | Pflicht-Gate | Eigenes Root-Eigentum an Cloud, Domains, Git-Repos & API-Konten (Anti-Geiselnahme) | | | | |
| KTR-02 | Pflicht-Gate | Vertragliche Übergabe von Quellcode, Prompts, Evals & IaC (volle Git-Historie) | | | | |
| KTR-03 | Pflicht-Gate | 'Leerer-Laptop'-Build & unabhängiger Staging-Deploy-Test (Bus-Faktor > 1) | | | | |
| KTR-04 | Hoch | Aufgezeichnete Technik-Übergabe & Störungs-Playbooks (Wissenstransfer) | | | | |
| KTR-05 | Pflicht-Gate | Schlüssel-Inventar, Zugangsrotation, Rechteentzug & meilensteingebundene Abnahme | | | | |

## Go / Warten / No-Go-Gate

NO-GO, sobald ein Punkt Blocker ist. WARTEN, solange ein Pflichtpunkt nicht Bestanden ist (N/A ausgenommen). GO, wenn alle Pflichtpunkte bestanden sind und die Bereitschaft (Bestanden / relevant) mindestens 85 % beträgt. Sonst WARTEN, bis die übrigen Punkte mit Priorität Hoch abgeschlossen sind.

## Quellen

- Production go-live and handover post-mortems (ERP, custom software, AI assistants)
- Regulation (EU) 2024/1689 (Artificial Intelligence Act)
- Regulation (EU) 2016/679 (GDPR), Art. 28
- MIT Project NANDA, The GenAI Divide: State of AI in Business 2025
