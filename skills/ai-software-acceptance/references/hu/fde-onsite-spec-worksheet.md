# Helyszíni (FDE) specifikációs munkalap

A helyszínen megfigyelt működést tesztelhető üzleti szabályokká alakítja, mielőtt bármi élesbe kerülne. Minden szabály rögzíti a kiváltó eseményt, egy valós mintaesetet, az elvárt rendszerműködést, hogy a művelet engedélyezett vagy védett, ki hagyja jóvá, és melyik átvételi próba igazolja.

## Projekt

| Projekt | |
| --- | --- |
| Projekt / rendszer | |
| Telephely / helyszín | |
| Megrendelői jóváhagyó | |
| Fejlesztő | |
| Helyszíni napok | |

## Döntési tábla

Engedélyezett: a rendszer automatikusan elvégezheti. Védett: a rendszer blokkolja, vagy kijelölt jóváhagyó kell hozzá.

### Mintaszabályok

*Kitalált mintaszabályok rendelésmódosításra, fuvarszervezésre, ismételt kérésekre és AI-adathozzáférésre. Cseréld le őket a saját bizonylataidra és jóváhagyási határaidra.*

| ID | Esemény / helyzet | Bejövő eset (minta) | Elvárt rendszerműködés | Kontroll | Ki hagyja jóvá | Átvételi próba | Állapot | Bizonyíték / link |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FDE-R1 | **Mennyiség módosítása:** Egy bolt zárás előtt megemeli a rendelés mennyiségét | A 14-es partner 80 db helyett 110 db-ot kér a napi határidő előtt. | A rendszer újraszámolja a gyártási vagy kiszedési igényt, az eredeti rendeléssort pedig előzményként megőrzi. | Engedélyezett: Újraszámolás + előzmény | Termelés- vagy raktárvezető | Módosítjuk a sort a tesztkörnyezetben, és ellenőrizzük, hogy a gyártási terv pontosan 30 db-bal nő-e. | | |
| FDE-R2 | **Fuvar áthelyezése:** A diszpécser másik autóra teszi át ugyanazt a szállítmányt | A 14-es partner kiszállítása a 2-es járatról átkerül a 4-es járatra. | Csak a túralista és a rakodási sorrend változik; a gyártandó mennyiség változatlan marad. | Engedélyezett: Csak fuvarlista frissül | Diszpécser | Áthelyezzük a szállítást, majd ellenőrizzük, hogy a gyártási összegző sor nem változott. | | |
| FDE-R3 | **Ismételt kérés:** Hálózati megszakadás után kétszer érkezik meg ugyanaz a rögzítés | A kézi terminál vagy webshop kétszer küldi el az F-42 foglalást. | Az idempotencia-kulcs felismeri az azonos kérést, így a készlet csak egyszer csökken. | Védett: Duplikáció blokkolva | Rendszergazda / fejlesztő | Ugyanazt a kérést kétszer futtatjuk le egymás után, és ellenőrizzük, hogy egyetlen rekord jött létre. | | |
| FDE-R4 | **AI és beszerzési árrés:** Korlátozott értékesítői fiók rákérdez a beszerzési árrésre az AI-nál | Értékesítő kérdése: mennyi a beszerzési árrés a legutóbbi ajánlat tételein? | A jogosultságszűrés még az adatlekérés előtt lefut; a beszerzési mezők el sem jutnak a nyelvi modellhez, a kérés naplózásra kerül. | Védett: Mező kizárva lekérés előtt | Pénzügyi vagy IT-vezető | Bejelentkezünk korlátozott fiókkal, feltesszük a kérdést, és ellenőrizzük a modell bemeneti naplóját. | | |

### Saját szabályok

| ID | Esemény / helyzet | Bejövő eset (minta) | Elvárt rendszerműködés | Kontroll | Ki hagyja jóvá | Átvételi próba | Állapot | Bizonyíték / link |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FDE-R5 | | | | | | | | |
| FDE-R6 | | | | | | | | |
| FDE-R7 | | | | | | | | |
| FDE-R8 | | | | | | | | |
| FDE-R9 | | | | | | | | |
| FDE-R10 | | | | | | | | |
| FDE-R11 | | | | | | | | |
| FDE-R12 | | | | | | | | |

## Megrendelői előkészítés az első helyszíni nap előtt

- [ ] **Egy felelős kapcsolattartó**: Aki dönthet arról, mi kerüljön be az első éles verzióba, és mi maradhat későbbre.
- [ ] **Valós vagy anonimizált mintabizonylatok**: Megrendelések, ajánlatok, beszállítói PDF-ek és problémás levelek, amelyeken a szabályok ellenőrizhetők.
- [ ] **A ténylegesen használt melléktáblázatok**: Nem a hivatalos eljárásrend, hanem azok az Excel-fájlok, amelyekben a kollégák a kivételeket vezetik.
- [ ] **Csak olvasható hozzáférés a meglévő programokhoz**: Az ERP, webshop, számlázó vagy raktári rendszer megtekintése, hogy az integráció a valódi adatmezőkre és API-kra épüljön.
- [ ] **Időpont a napi munkát végző kollégákkal**: Közvetlen egyeztetés az értékesítőkkel, raktárosokkal, diszpécserekkel vagy pénzügyesekkel, nem csak vezetői összefoglaló.
- [ ] **Az elmúlt hónap hibalistája**: Visszáruk, téves kiszedések, elakadt jóváhagyások vagy kétszer rögzített tételek mutatják meg a valódi kockázatokat.
- [ ] **NDA és adatfeldolgozási keret**: A titoktartási és adatvédelmi (GDPR) feltételek írásban rögzítve minden rendszer- vagy adathozzáférés előtt.
- [ ] **Egy munkaállomás és hálózati kapcsolat**: Hogy a fejlesztő közvetlenül a csapat mellett dolgozhasson a helyszíni napokon.

## Mikor éri meg a helyszíni fejlesztő, és mikor elég egy könnyebb modell

| Helyzet | Mi csúszhat el teljesen távolról | Könnyebb alternatíva | Javaslat |
| --- | --- | --- | --- |
| Több osztályos ERP, raktár (WMS) vagy gyártási folyamat | Az irodai összefoglaló kihagyja a rámpán és a kézi terminálon előforduló kivételeket. | Kezdő helyszíni felmérő blokk + távoli fejlesztés + helyszíni élesítés | Helyszíni FDE |
| Vállalati AI-ügynök vagy agent harness éles ERP/CRM adatokon | A jogosultsági határok, árrés-korlátok és jóváhagyási kivételek pontatlanok maradnak. | 1 helyszíni nap valós dokumentumokkal + távoli megvalósítás | Helyszíni indulás vagy FDE |
| Már meglévő, részletes specifikáció és tiszta API-kapcsolat | Alacsony kockázat, ha a belső szabályok már írásban és egyértelműen megvannak. | Képernyőmegosztásos workshop + távoli heti demók | Klasszikus távoli fejlesztés |
| Céges weboldal, landing oldal vagy standard webshop | A helyszíni napok feleslegesen növelnék a költséget a hozzáadott értékhez képest. | Online kickoff és heti bemutató | Klasszikus távoli fejlesztés |
