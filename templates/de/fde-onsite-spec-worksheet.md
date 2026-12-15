# FDE-Arbeitsblatt für die Vor-Ort-Spezifikation

Überführt das vor Ort Beobachtete in testbare Geschäftsregeln, bevor etwas in Produktion geht. Jede Regel benennt Auslöser, realen Beispielfall, erwartetes Systemverhalten, ob die Aktion erlaubt oder abgesichert ist, wer freigibt und welcher Abnahmetest es belegt.

## Projekt

| Projekt | |
| --- | --- |
| Projekt / System | |
| Standort | |
| Freigabe beim Auftraggeber | |
| Entwickler | |
| Vor-Ort-Tage | |

## Entscheidungstabelle

Erlaubt: Das System darf es automatisch ausführen. Abgesichert: Das System blockiert es, oder es braucht eine benannte Freigabe.

### Beispielregeln

*Fiktive Beispielregeln zu Mengenänderung, Disposition, doppelten Anfragen und KI-Datenzugriff. Ersetzen Sie sie durch Ihre eigenen Belege und Freigabegrenzen.*

| ID | Ereignis / Fall | Eingehender Beispielfall | Erwartetes Systemverhalten | Kontrolle | Freigabe durch | Abnahmetest | Status | Nachweis / Link |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FDE-R1 | **Mengenänderung:** Eine Filiale erhöht die Bestellmenge vor Annahmeschluss | Filiale 14 ändert die Bestellung vor Annahmeschluss von 80 auf 110 Stück. | Das System berechnet den Produktions- oder Kommissionierbedarf neu und speichert die ursprüngliche Position im Verlauf. | Erlaubt: Neuberechnung + Verlauf | Produktions- oder Lagerleitung | Position in der Testumgebung ändern und prüfen, ob der Tagesbedarf exakt um 30 Stück steigt. | | |
| FDE-R2 | **Tourenwechsel:** Die Disposition legt eine Lieferung auf ein anderes Fahrzeug | Filiale 14 wird vor dem Verladen von Tour 2 auf Tour 4 umgeplant. | Nur Tourenliste und Ladereihenfolge ändern sich; die Produktionsmenge bleibt unverändert. | Erlaubt: Nur Tourenplan ändert sich | Disposition | Lieferung umplanen und bestätigen, dass die Produktionssumme identisch bleibt. | | |
| FDE-R3 | **Doppelte Anfrage:** Nach einem kurzen Netzabbruch trifft dieselbe Buchung zweimal ein | Scanner oder Onlineshop senden die Reservierung F-42 zweimal hintereinander. | Ein Idempotenz-Schlüssel erkennt die Wiederholung; der Bestand wird nur einmal reserviert. | Abgesichert: Doppelbuchung verhindert | IT-Leitung / Entwickler | Identische Anfrage zweimal absenden und prüfen, dass genau ein Datensatz existiert. | | |
| FDE-R4 | **KI & Einkaufsmarge:** Ein eingeschränktes Vertriebskonto fragt die KI nach Einkaufsmargen | Anfrage im Vertrieb: Wie hoch ist unsere Einkaufsmarge im letzten Angebot? | Die Rechteprüfung entfernt Margenfelder vor dem Datenabruf; das Modell erhält sie nicht, und die Anfrage wird protokolliert. | Abgesichert: Vor Abruf gefiltert | Finanz- oder IT-Verantwortlicher | Mit eingeschränktem Konto anfragen und im Eingabeprotokoll des Modells die Ausblendung prüfen. | | |

### Ihre Regeln

| ID | Ereignis / Fall | Eingehender Beispielfall | Erwartetes Systemverhalten | Kontrolle | Freigabe durch | Abnahmetest | Status | Nachweis / Link |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FDE-R5 | | | | | | | | |
| FDE-R6 | | | | | | | | |
| FDE-R7 | | | | | | | | |
| FDE-R8 | | | | | | | | |
| FDE-R9 | | | | | | | | |
| FDE-R10 | | | | | | | | |
| FDE-R11 | | | | | | | | |
| FDE-R12 | | | | | | | | |

## Vorbereitung durch den Auftraggeber vor dem ersten Vor-Ort-Tag

- [ ] **Ein fester Ansprechpartner für v1-Entscheidungen**: Damit direkt festgelegt werden kann, was in die erste Version gehört und was später folgt.
- [ ] **Reale oder anonymisierte Musterbelege**: Bestellungen, Angebote, Lieferanten-PDFs und Sonderfälle, an denen Regeln geprüft werden.
- [ ] **Die tatsächlich genutzten Excel-Nebenlisten**: Sie zeigen jene täglichen Ausnahmen, die in offiziellen Prozessbeschreibungen fehlen.
- [ ] **Lesender Zugriff auf bestehende Systeme**: Einblick in ERP-, Shop- oder Rechnungsdaten, damit Schnittstellen zu den echten Feldern passen.
- [ ] **Zeitfenster mit den täglichen Anwendern**: Direkte Gespräche mit Vertrieb, Lager, Disposition oder Buchhaltung statt reiner Zusammenfassungen.
- [ ] **Fehler- und Ausnahmeliste des letzten Monats**: Retouren, Fehlgriffe, verzögerte Freigaben oder Doppelbuchungen zeigen den größten Hebel.
- [ ] **Unterzeichnete NDA und AVV nach DSGVO**: Vertraulichkeit und Auftragsverarbeitung schriftlich geregelt, bevor ein Zugriff erfolgt.
- [ ] **Ein Arbeitsplatz mit Netzzugang vor Ort**: Damit der Entwickler an den Vor-Ort-Tagen unmittelbar neben dem Team arbeiten kann.

## Wann sich Vor-Ort-Engineering lohnt und wann ein schlankeres Modell passt

| Ausgangslage | Risiko bei reiner Remote-Aufnahme | Schlankere Alternative | Empfehlung |
| --- | --- | --- | --- |
| Abteilungsübergreifendes ERP, Lager (WMS) oder Fertigungsablauf | Aus dem Konferenzraum sieht man die Rampe und die echten Scanner-Sonderfälle nicht. | Vor-Ort-Startblock + Remote-Entwicklung + Vor-Ort-Go-Live | Forward Deployed Engineer |
| Produktiver KI-Agent oder Agent-Harness an ERP/CRM-Daten | Rollenrechte, Margenschutz und Freigabegrenzen bleiben zu ungenau beschrieben. | 1 Vor-Ort-Tag mit echten Dokumenten + Remote-Umsetzung | Vor-Ort-Start oder FDE |
| Klares vorhandenes Lastenheft und dokumentierte APIs | Geringes Risiko, wenn Geschäftsregeln und Schnittstellen bereits feststehen. | Bildschirmaufnahme des Ablaufs + Online-Workshop | Klassische Remote-Entwicklung |
| Unternehmenswebsite, Landingpage oder Standard-Onlineshop | Reisezeit erhöht die Kosten ohne entsprechenden fachlichen Mehrwert. | Online-Kickoff und wöchentliche Zwischenstände | Klassische Remote-Entwicklung |
