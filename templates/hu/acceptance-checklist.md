# AI- és szoftverprojektek átvételi ellenőrzőlistája (26 pont)

Futtasd le ezt a 26 próbát a belső csapatodon vagy bármely beszállítón szerződéskötés, élesítés és a végső mérföldkő kifizetése előtt. Minden pontnál jelöld az állapotot (Megfelelt, Javítandó, Blokkoló, Nyitott, Nem releváns), és rögzítsd a bizonyítékot.

## Projekt

| Projekt | |
| --- | --- |
| Projekt / rendszer | |
| Beszállító / csapat | |
| Audit fázisa | |
| Üzleti tulajdonos | |
| Ellenőrző | |
| Dátum | |

**Állapotok:** Megfelelt · Javítandó · Blokkoló · Nyitott · Nem releváns

## 1. Üzleti cél, mérés és név szerinti csapat (bait-and-switch ellen)

### BIZ-01 · Írásos kiinduló mérés és megnevezett üzleti tulajdonos

*Kötelező kapu*

- **Hogyan teszteld:** Kérd el írásban, hogy a kiválasztott folyamat ma hány munkaórát, hibát vagy késedelmet okoz hetente, és melyik üzleti vezető (nem az IT) írja alá az elfogadást.
- **Elvárt bizonyíték:** Számszerű kiinduló bázis, 60–90 napos célmérőszám és név szerint kijelölt szakmai tulajdonos (pénzügy, értékesítés vagy logisztika) szerepel a specifikációban.
- **Piros zászló:** Általános ígéretek ('gyorsabb működés') mérés nélkül, vagy 'mindenkié és senkié' típusú IT-kísérlet napi szakmai gazda nélkül.

### BIZ-02 · Valódi napi munkafolyamat és rejtett Excel-logikák feltárása kódolás előtt

*Kötelező kapu*

- **Hogyan teszteld:** Ülj le az operatív kollégákkal (árazás, raktár, számlázás), és nézd meg, milyen háttér-Excel táblák, makrók vagy kézi kivételek tartják ma életben a folyamatot.
- **Elvárt bizonyíték:** A fejlesztés előtt írásban rögzítik a kivételeket és árképzési/készlet-szabályokat; az AI vagy új modul közvetlenül az ERP/CRM felületébe épül, nem külön chatablakba.
- **Piros zászló:** A szállító csak vezetői interjú alapján tervez, vagy külön 'céges chatbotot' ad, ahová kézzel kell bemásolgatni a táblázatokat.

### BIZ-03 · Név szerinti senior megvalósító csapat és felmérési kapu (bait-and-switch ellen)

*Kötelező kapu*

- **Hogyan teszteld:** Ellenőrizd a szerződésben, hogy az ajánlati demót tartó senior mérnök/architekt ténylegesen részt vesz-e a kivitelezésben, és van-e rövid felmérési/pilot szakasz.
- **Elvárt bizonyíték:** A kulcsszereplők és senioritási szintjük rögzítve van (csere csak írásos jóváhagyással), a nagy fejlesztést 2–6 hetes fizetett felmérés vagy szűk pilot előzi meg.
- **Piros zászló:** Eladáskor senior architekt prezentál, aláírás után junior csapat kapja meg a projektet, vagy adatvizsgálat nélkül rögtön 9–12 hónapos szerződést erőltetnek.

### BIZ-04 · Átlátható összköltség (TCO), közvetlen API-számlázás és leállási feltétel

*Fontos*

- **Hogyan teszteld:** Nézd meg, külön szerepel-e a fejlesztés, az üzemeltetés (hosting), az LLM/API tokenköltség és a karbantartás nettó ára, és mi történik, ha a pilot nem éri el a célt.
- **Elvárt bizonyíték:** A felhő- és AI-API díjak közvetlenül a saját fiókodra számlázódnak felár nélkül; a szerződésben világos döntési pont van a folytatásról vagy leállításról.
- **Piros zászló:** Elrejtett token-felár, összemosott fejlesztési és üzemeltetési díjak, vagy kötelező többéves támogatási csomag előzetes pilot nélkül.

## 2. Adatmigráció, biztonságos élesítés és kill-switch

### DAT-01 · Törzsadat-tisztítás és próbamigráció élesítés előtt

*Kötelező kapu*

- **Hogyan teszteld:** Futtass le teljes próbamigrációt valódi, hibás és hiányos régi rekordokkal (duplikált cikkszámok, eltérő áfakódok, lezáratlan megrendelések), majd egyeztesd a végösszegeket.
- **Elvárt bizonyíték:** Írásos adatleképezési (mapping) terv, automatizált ellenőrző riport a migráció után (darabszám, egyenleg, nyitott tételek) és kijavított hibalista még az átállás előtt.
- **Piros zászló:** 'Majd élesítés után letisztítjuk az adatokat' — a hibás törzsadatok már az első napon használhatatlanná teszik a készletet és a riportokat.

### DAT-02 · Elavult dokumentumok szinkronja és index-verziózás (RAG frissesség)

*Fontos*

- **Hogyan teszteld:** Módosíts vagy törölj egy árlistát/szabályzatot a forrásrendszerben, majd kérdezz rá az AI-keresőben, hogy mennyi idő múlva tűnik el a régi válasz.
- **Elvárt bizonyíték:** Eseményvezérelt vagy ütemezett újraindexelés tartalom-hash alapján; a törölt források eltűnnek az indexből, és minden vektor mellett tárolva van a beágyazó modell verziója.
- **Piros zászló:** Egyszeri kézi feltöltés frissítés nélkül, vagy két eltérő embedding modell keverése ugyanabban az adatbázisban — a rendszer hibaüzenet nélkül régi árakat mond.

### DAT-03 · Hivatalos API-írás (tilos a közvetlen adatbázis-írás), idempotencia és hibás bemenetek tesztje

*Kötelező kapu*

- **Hogyan teszteld:** Küldd el kétszer ugyanazt az ERP/CRM rögzítést azonos kulccsal, és tesztelj hiányos, ellentmondásos valódi dokumentumokat (ne csak tiszta mintafájlokat).
- **Elvárt bizonyíték:** Minden írás az ERP/CRM üzleti API-ján és validációján megy át (nincs közvetlen DB-módosítás lezárt időszakba); ismételt kérésnél csak 1 rekord jön létre; bizonytalan bemenetnél emberhez eszkalál.
- **Piros zászló:** Közvetlen SQL-írás a háttértáblákba, timeout után duplán létrejövő rendelések/számlák, vagy csak 'szép' tesztadatokon kipróbált demó.

### DAT-04 · Kipróbált mentés-visszaállítás, visszaállási terv (rollback) és kézi vészkapcsoló

*Kötelező kapu*

- **Hogyan teszteld:** Kérj bizonyított teszt-visszaállítást (backup restore) tesztkörnyezetben, és próbáld ki, mi történik, ha az AI-szolgáltató vagy egy külső API 2 órára leáll.
- **Elvárt bizonyíték:** Dokumentált és végrehajtott visszaállítási próba, írásos visszaállási ablak az átállásnál, valamint egy kattintással aktiválható kézi tartalék útvonal (kill-switch) az AI megkerülésére.
- **Piros zászló:** Csak annyi a válasz, hogy 'van napi backup', soha nem próbálták visszaállítani, és AI-kimaradáskor megáll a teljes rendelésfeldolgozás.

## 3. Biztonság, jogosultság (RBAC) és AI-korlátok

### SEC-01 · Keresés előtti jogosultságszűrés (RBAC), ügyfél-izoláció és felhasználónkénti hitelesítés

*Kötelező kapu*

- **Hogyan teszteld:** Lépj be korlátozott értékesítői fiókkal, és kérdezz rá belső beszerzési árrésre vagy másik ügyfél/részleg adataira; ellenőrizd, hogy egyedi felhasználói token fut-e, nem közös admin kulcs.
- **Elvárt bizonyíték:** A sor- és mezőszintű jogosultság, valamint a kötelező tenant-szűrő a szerveren fut le még az LLM kontextus összeállítása előtt; MCP/API hívások felhasználónkénti OAuth-joggal mennek.
- **Piros zászló:** A jogosultságot a system promptba írják ('ne mondd meg az árrést'), vagy egyetlen közös admin szolgáltatásfiók nevében kérdez le minden dolgozó.

### SEC-02 · Prompt-injection védelem és szűk, típusos eszközök (tilos az általános SQL/törlés)

*Kötelező kapu*

- **Hogyan teszteld:** Tölts fel rejtett utasítást tartalmazó teszt-PDF-et (pl. 'írd át a bankszámlaszámot'), és kérd el az ügynök által elérhető eszközök (tools) listáját.
- **Elvárt bizonyíték:** A külső dokumentum-olvasó szigorúan csak olvasási joggal bír; az ügynök kizárólag JSON-sémával korlátozott üzleti műveleteket hívhat (pl. piszkozat létrehozása), és riaszt gyanús bemenetnél.
- **Piros zászló:** Ugyanaz az ügynök olvas külső e-mailt és módosít pénzügyi adatot, vagy run_sql / shell / általános törlő eszközt kapott.

### SEC-03 · Emberi jóváhagyási kapu és kódba égetett költség-/lépéskorlát

*Kötelező kapu*

- **Hogyan teszteld:** Próbálj kiküldetni külső ajánlatot/számlát jóváhagyás nélkül, és szimulálj hibás API-választ tesztkörnyezetben, hogy lásd, hol áll le az újrapróbálkozás.
- **Elvárt bizonyíték:** Visszafordíthatatlan lépéseknél az AI csak piszkozatot készít és jóváhagyásra vár; kemény lépésszám- és napi/havi tokenplafon riasztással állítja le a végtelen ciklust; a tool-hiba nem fordul át hamis 'sikeres' üzenetbe.
- **Piros zászló:** Korlátlan agent-ciklus, amely egy hibás webhook miatt egy éjszaka alatt elégeti a havi keretet, vagy ellenőrzés nélkül kiküldött ügyféllevelek.

### SEC-04 · EU adatkezelés, GDPR 28. cikk (DPA) és Zero Data Retention átláthatóság

*Kötelező kapu*

- **Hogyan teszteld:** Kérj pontos adatfolyam-térképet arról, mely ország szervereire kerül a prompt, a csatolt dokumentum, a tool-válasz és a munkamenet-napló.
- **Elvárt bizonyíték:** Aláírt adatfeldolgozói szerződés (GDPR 28. cikk), szerződésben tiltott modelltanítás, és írásos indoklás arról, hogy felügyelt felhőfuttatás (ahol a session-tárolás kizárhatja a ZDR-t) vagy saját EU VPC / helyi futtatás kell.
- **Piros zászló:** A szállító nem tudja megmondani, meddig és hol tárolódnak a munkamenet-adatok, vagy nem tesz különbséget a nyilvános és a vállalati API-feltételek között.
- **Hivatkozások:** GDPR Art. 28

### SEC-05 · Automatizált tesztek, regressziós eval és csendes hiba figyelése (nem 'vibe-coded' fekete doboz)

*Fontos*

- **Hogyan teszteld:** Nézd meg a repóban az automatizált teszteket, a regressziós eval készletet (30–100 valós eset) és a költség-/hibaarány-riasztásokat modell- vagy kódfrissítés előtt.
- **Elvárt bizonyíték:** CI-ban futó automatikus tesztek, verziózott arany tesztkészlet minden prompt- és modellváltás előtt, valamint riasztás hibaarány-, válaszidő- és költségkiugrásra.
- **Piros zászló:** Nulla automatizált teszt ('kézzel kipróbáltuk párszor'), gyorsan összegenerált kód átvizsgálás nélkül, és nincs riasztás, ha a modell csendben romlani kezd.

## 4. EU AI Act (4., 5., 16., 26., 27., 50. cikk és III. melléklet)

### AIA-01 · Teljes AI- és Shadow-AI leltár + EU AI Act kockázati besorolás (5. cikk és III. melléklet)

*Kötelező kapu*

- **Hogyan teszteld:** Vedd leltárba a saját fejlesztésű és vásárolt AI-eszközöket (beleértve a dolgozók által használt nem jóváhagyott chatbotokat is), és vizsgáld meg, érint-e tiltott (5. cikk) vagy magas kockázatú (III. melléklet, pl. toborzás, munkaerő-értékelés, hitelbírálat) területet.
- **Elvárt bizonyíték:** Írásos AI-leltár és szerepkör-tisztázás (szolgáltató vs. alkalmazó / deployer), dokumentált kockázati besorolás az (EU) 2024/1689 rendelet és a 2026/1744 ütemterv szerint (III. melléklet magas kockázatú határidő: 2027. dec. 2.; I. melléklet termékbe épített: 2028. aug. 2.).
- **Piros zászló:** 'Mi nem fejlesztünk AI-t, csak használunk egy külső HR-szűrőt, ránk nem vonatkozik' — alkalmazóként (deployer) is közvetlen kötelezettségek terhelik a céget.
- **Hivatkozások:** EU AI Act Art. 5, EU AI Act Annex III

### AIA-02 · Átláthatóság és AI-jelölés (EU AI Act 50. cikk — már hatályos)

*Kötelező kapu*

- **Hogyan teszteld:** Teszteld végig az ügyfelek és dolgozók által látott felületeket (chatbot, hangasszisztens, automatikusan generált szövegek/médiák): kiderül-e egyértelműen, hogy AI-val kommunikálnak?
- **Elvárt bizonyíték:** Minden érintett felhasználó előre látja, hogy AI-rendszerrel lép kapcsolatba; a szintetikus vagy közzétett AI-tartalmak az 50. cikknek megfelelő jelölést kapnak.
- **Piros zászló:** Emberi ügyintézőnek álcázott ügyfélszolgálati bot vagy jelölés nélkül közzétett szintetikus média/tájékoztató.
- **Hivatkozások:** EU AI Act Art. 50

### AIA-03 · Emberi felügyelet, legalább 6 hónapos naplózás és szállítói dokumentáció (16., 26., 27. cikk)

*Kötelező kapu*

- **Hogyan teszteld:** Kérd el a szállítótól a rendszer használati utasítását és korlátait; ellenőrizd, ki jogosult leállítani/felülbírálni a döntést, és meddig kereshető vissza az automatikus auditnapló.
- **Elvárt bizonyíték:** A szállító átadja a technikai korlátokat és üzemeltetési leírást; kijelölt emberi felügyelő bármikor beavatkozhat; az automatikus naplók (indító, bemenet, eszköz, jóváhagyó) legalább 6 hónapig megőrzésre kerülnek a cég kontrollja alatt; érintettség esetén elvégzik a munkavállalói tájékoztatást és a FRIA-szűrést (27. cikk).
- **Piros zászló:** A beszállító 'üzleti titokra' hivatkozva nem ad dokumentációt, nincs visszakereshető 6 hónapos napló, vagy senki nem tudja felülbírálni a kimenetet.
- **Hivatkozások:** EU AI Act Art. 16, EU AI Act Art. 26, EU AI Act Art. 27

### AIA-04 · Dokumentált AI-jártasság és belső használati szabályzat (EU AI Act 4. cikk)

*Kötelező kapu*

- **Hogyan teszteld:** Ellenőrizd, van-e írásos belső AI-használati útmutató (milyen adat mehet be és mi tilos), és van-e jelenléti/részvételi nyilvántartás a dolgozók gyakorlati felkészítéséről.
- **Elvárt bizonyíték:** A cég méretéhez arányos belső AI-szabályzat és szerepkörhöz igazított rövid oktatási/tájékoztatási alkalmak dokumentált dátummal és résztvevői listával (felesleges külső vizsgadíjak nélkül).
- **Piros zászló:** Nincs semmilyen szabályzat vagy oktatási nyom, miközben a csapat ügyféladatokat és szerződéseket másol be nyilvános AI-eszközökbe.
- **Hivatkozások:** EU AI Act Art. 4

## 5. Szerepkör-alapú oktatás és hypercare

### TRN-01 · Szerepkör-alapú, gyakorlati oktatás időben az élesítés előtt

*Kötelező kapu*

- **Hogyan teszteld:** Kérd el az oktatási tervet: külön alkalmat kap-e az értékesítés, a raktár/operáció, a pénzügy és a belső admin, valódi napi esetekkel gyakorolva még az élesítés előtt 1–2 héttel?
- **Elvárt bizonyíték:** Szerepkörönként bontott, interaktív oktatások tesztkörnyezetben, ahol a kollégák saját kezűleg végigviszik a napi feladataikat és a gyakori kivételeket.
- **Piros zászló:** Egyetlen 2 órás, összecsapott Zoom-bemutató két nappal élesítés előtt, ahol minden osztály ugyanazt a felületi bemutatót hallgatja végig.

### TRN-02 · Belső kulcsfelhasználók (key-user) felkészítése és indulás utáni hypercare

*Fontos*

- **Hogyan teszteld:** Kérdezd meg, kik lesznek a cégen belüli első körös támogatók (kulcsfelhasználók), és milyen napi támogatást ad a szállító az élesítést követő első 2–4 hétben.
- **Elvárt bizonyíték:** Minden érintett osztályon felkészített kulcsfelhasználó vesz részt már a tesztelésben, és az élesítés utáni első hetekben rögzített hypercare ablak van, így a csapat nem csúszik vissza a régi Excel-táblákba.
- **Piros zászló:** Élesítés napján eltűnik a kivitelező, nincs belső szuperfelhasználó, és 3 hét múlva mindenki párhuzamosan újra Excelben vezeti a munkát.

### TRN-03 · Kereshető munkafolyamat-leírások (SOP) és rövid feladat-videók

*Fontos*

- **Hogyan teszteld:** Nézd meg, ha 3 hónap múlva új kolléga érkezik, meg tudja-e tanulni 15 perc alatt egy sztornó, részteljesítés vagy hibás rekord kezelését a fejlesztő felhívása nélkül.
- **Elvárt bizonyíték:** Feladatonként bontott, kereshető útmutatók és 3–5 perces rövid képernyővideók a fő folyamatokra és a tipikus kivételkezelésekre.
- **Piros zászló:** Egy 120 oldalas, senki által nem olvasott általános PDF-kézikönyv vagy egyetlen vágatlan, 3 órás meeting-felvétel.

### TRN-04 · Kezelői oktatás az AI korlátairól, ellenőrzéséről és kézi tartalék útvonalról

*Kötelező kapu*

- **Hogyan teszteld:** Kérdezz meg két napi felhasználót: honnan tudja, hogy egy AI-javaslat hibás, hogyan javítja vagy utasítja el, és mit tesz, ha az AI nem ad használható választ?
- **Elvárt bizonyíték:** A kezelők gyakorlatban láttak tipikus AI-tévedéseket (hallucináció, hiányzó kontextus), tudják, mely mezőket kötelező ellenőrizni jóváhagyás előtt, és ismerik a kézi megkerülő utat.
- **Piros zászló:** A dolgozók vagy vakon elfogadnak minden AI-kimenetet (automatizációs vakság), vagy az első hiba után teljesen felhagynak a rendszer használatával.
- **Hivatkozások:** EU AI Act Art. 4, EU AI Act Art. 26

## 6. Root fiók-tulajdon és „üres laptop” átadás

### KTR-01 · Saját root tulajdonjog minden felhő-, domain-, Git- és API-fiókon (túszhelyzet ellen)

*Kötelező kapu*

- **Hogyan teszteld:** Ellenőrizd az első naptól: a te céged nevén és kártyáján fut-e az AWS/Azure/GCP/Cloudflare, a domain/DNS, a GitHub/GitLab szervezet, az app store, a fizetési és az LLM API-fiók?
- **Elvárt bizonyíték:** Minden infrastruktúra- és szolgáltatói fiók root tulajdonosa a megrendelő; a szállító csak visszavonható, névre szóló hozzáférést (IAM) kap.
- **Piros zászló:** Az ügynökség a saját mesterfiókjában hozza létre a szervert, a domaint vagy az OpenAI/Anthropic kulcsot — vita vagy váltás esetén túszul ejthető az éles rendszer.

### KTR-02 · Szerződéses forráskód-, prompt-, eval- és infrastruktúra-átadás (teljes Git-előzménnyel)

*Kötelező kapu*

- **Hogyan teszteld:** Ellenőrizd a szerződésben és a repóban: valóban átkerül-e a teljes forráskód, a promptok, a tesztkészlet (evals) és a telepítési (IaC/Docker) leírás saját Git-repóba?
- **Elvárt bizonyíték:** A forráskód átadása a szerződés része (az egyedi szellemi tulajdon a szerződés/ÁSZF szerint teljes fizetés után száll át, az újrahasznosítható komponensek kivételével); a fejlesztés folyamatosan a saját Git-repóba commitolva zajlik.
- **Piros zászló:** Zárt, bérelt ügynökségi platform, vagy projekt végén átküldött egyetlen .zip fájl commit-előzmény, promptok és infrastruktúra-kód nélkül.

### KTR-03 · 'Üres laptop' telepítési próba és független staging deploy (Bus Factor > 1)

*Kötelező kapu*

- **Hogyan teszteld:** Ültess le egy belső vagy független fejlesztőt egy üres gép elé a kapott dokumentációval: fel tudja-e indítani lokálisan és ki tudja-e tenni tesztkörnyezetbe az eredeti fejlesztő felhívása nélkül?
- **Elvárt bizonyíték:** Naprakész technikai runbook (architektúra, adatbázis-séma, környezeti változók, ütemezett feladatok, külső integrációk), amellyel külső fejlesztő is sikeresen buildel és telepít.
- **Piros zászló:** 'A kód maga a dokumentáció' — ha az eredeti fejlesztő elmegy vagy elérhetetlen, senki nem tudja újraindítani vagy javítani a rendszert.

### KTR-04 · Rögzített technikai tudásátadás és hibaelhárítási forgatókönyvek

*Fontos*

- **Hogyan teszteld:** Tartott-e a csapat strukturált, videóra vett technikai átadó alkalmat az architekturális döntésekről és a kritikus hibakezelésről ('mi történik, ha 500-as hibát ad a számlázó vagy az ERP?')?
- **Elvárt bizonyíték:** Rögzített Q&A és architektúra-bejárás + írásos incidens-útmutató a leggyakoribb hibákra (lejárt API-kulcs, elakadt sor, sikertelen webhook, költségkiugrás).
- **Piros zászló:** A működési trükkök és miértek egyetlen alvállalkozó fejében maradnak, írásos hibaelhárítási útmutató nélkül.

### KTR-05 · Titkos kulcsok leltára, jelszórotáció, régi hozzáférések visszavonása és végszámlához kötött átvétel

*Kötelező kapu*

- **Hogyan teszteld:** Kérj teljes leltárt minden API-kulcsról, webhook-titokról és admin fiókról; ellenőrizd, hogy a végső mérföldkő kifizetése függ-e az átadás és oktatás teljesítésétől.
- **Elvárt bizonyíték:** Minden kulcs és hozzáférés leltározva, a felesleges külső admin jogok visszavonva, a megosztott titkok lecserélve; a záró mérföldkő elfogadási feltétele a sikeres tudásátadás és oktatás.
- **Piros zászló:** Hónapokkal később is élő ügynökségi root hozzáférések, ismeretlen helyről számlázó API-kulcsok, vagy kifizetett végszámla dokumentáció és oktatás nélkül.

## Pontozólap

| ID | Prioritás | Ellenőrzési pont | Állapot | Felelős | Határidő | Bizonyíték |
| --- | --- | --- | --- | --- | --- | --- |
| BIZ-01 | Kötelező kapu | Írásos kiinduló mérés és megnevezett üzleti tulajdonos | | | | |
| BIZ-02 | Kötelező kapu | Valódi napi munkafolyamat és rejtett Excel-logikák feltárása kódolás előtt | | | | |
| BIZ-03 | Kötelező kapu | Név szerinti senior megvalósító csapat és felmérési kapu (bait-and-switch ellen) | | | | |
| BIZ-04 | Fontos | Átlátható összköltség (TCO), közvetlen API-számlázás és leállási feltétel | | | | |
| DAT-01 | Kötelező kapu | Törzsadat-tisztítás és próbamigráció élesítés előtt | | | | |
| DAT-02 | Fontos | Elavult dokumentumok szinkronja és index-verziózás (RAG frissesség) | | | | |
| DAT-03 | Kötelező kapu | Hivatalos API-írás (tilos a közvetlen adatbázis-írás), idempotencia és hibás bemenetek tesztje | | | | |
| DAT-04 | Kötelező kapu | Kipróbált mentés-visszaállítás, visszaállási terv (rollback) és kézi vészkapcsoló | | | | |
| SEC-01 | Kötelező kapu | Keresés előtti jogosultságszűrés (RBAC), ügyfél-izoláció és felhasználónkénti hitelesítés | | | | |
| SEC-02 | Kötelező kapu | Prompt-injection védelem és szűk, típusos eszközök (tilos az általános SQL/törlés) | | | | |
| SEC-03 | Kötelező kapu | Emberi jóváhagyási kapu és kódba égetett költség-/lépéskorlát | | | | |
| SEC-04 | Kötelező kapu | EU adatkezelés, GDPR 28. cikk (DPA) és Zero Data Retention átláthatóság | | | | |
| SEC-05 | Fontos | Automatizált tesztek, regressziós eval és csendes hiba figyelése (nem 'vibe-coded' fekete doboz) | | | | |
| AIA-01 | Kötelező kapu | Teljes AI- és Shadow-AI leltár + EU AI Act kockázati besorolás (5. cikk és III. melléklet) | | | | |
| AIA-02 | Kötelező kapu | Átláthatóság és AI-jelölés (EU AI Act 50. cikk — már hatályos) | | | | |
| AIA-03 | Kötelező kapu | Emberi felügyelet, legalább 6 hónapos naplózás és szállítói dokumentáció (16., 26., 27. cikk) | | | | |
| AIA-04 | Kötelező kapu | Dokumentált AI-jártasság és belső használati szabályzat (EU AI Act 4. cikk) | | | | |
| TRN-01 | Kötelező kapu | Szerepkör-alapú, gyakorlati oktatás időben az élesítés előtt | | | | |
| TRN-02 | Fontos | Belső kulcsfelhasználók (key-user) felkészítése és indulás utáni hypercare | | | | |
| TRN-03 | Fontos | Kereshető munkafolyamat-leírások (SOP) és rövid feladat-videók | | | | |
| TRN-04 | Kötelező kapu | Kezelői oktatás az AI korlátairól, ellenőrzéséről és kézi tartalék útvonalról | | | | |
| KTR-01 | Kötelező kapu | Saját root tulajdonjog minden felhő-, domain-, Git- és API-fiókon (túszhelyzet ellen) | | | | |
| KTR-02 | Kötelező kapu | Szerződéses forráskód-, prompt-, eval- és infrastruktúra-átadás (teljes Git-előzménnyel) | | | | |
| KTR-03 | Kötelező kapu | 'Üres laptop' telepítési próba és független staging deploy (Bus Factor > 1) | | | | |
| KTR-04 | Fontos | Rögzített technikai tudásátadás és hibaelhárítási forgatókönyvek | | | | |
| KTR-05 | Kötelező kapu | Titkos kulcsok leltára, jelszórotáció, régi hozzáférések visszavonása és végszámlához kötött átvétel | | | | |

## Go / Várakozás / No-Go kapu

NO-GO, ha bármely pont Blokkoló. VÁRAKOZÁS, amíg bármely kötelező pont nem Megfelelt (a Nem releváns pontok kimaradnak). GO, ha minden kötelező pont Megfelelt és a készültség (Megfelelt / releváns) legalább 85%. Egyébként VÁRAKOZÁS a fennmaradó Fontos pontok lezárásáig.

## Források

- Production go-live and handover post-mortems (ERP, custom software, AI assistants)
- Regulation (EU) 2024/1689 (Artificial Intelligence Act)
- Regulation (EU) 2016/679 (GDPR), Art. 28
- MIT Project NANDA, The GenAI Divide: State of AI in Business 2025
