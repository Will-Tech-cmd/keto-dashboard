# Keto-Dashboard

Eine deutschsprachige PWA für den Alltag einer ketogenen Ernährung: Barcode scannen,
Nährwerte prüfen, Mahlzeiten eintragen, Gewicht verfolgen, Rezepte pflegen — offline nutzbar und
ohne Konto. Alle Daten bleiben auf dem Gerät.

**→ [will-tech-cmd.github.io/keto-dashboard](https://will-tech-cmd.github.io/keto-dashboard/)**

Die App ist für zwei Personen ausgelegt (zwei Profile mit eigenen Zielwerten, umschaltbar
über die Kopfzeile). Zwei Geräte lassen sich über eine Backup-Datei abgleichen.

---

## Funktionen

### Start
- Wochenstreifen zum Blättern; auch der morgige Tag lässt sich schon befüllen (Essensplanung)
- Vier Zielringe — Kalorien, Netto-Kohlenhydrate, Fett, Eiweiß — mit Restbudget
- Mahlzeiten nach Frühstück/Mittag/Abend/Snack gruppiert, jede Zeile bearbeitbar
- **Portion ans zweite Profil weiterreichen:** Der Eintragen-Knopf ist geteilt — links „+ Name"
  trägt bei beiden ein, rechts wie gewohnt nur bei dir. „Rückgängig" nimmt beide zurück. Ein
  Eintrag ist dabei eine Kopie, keine neue Rechnung: ändert sich das Produkt später, bleiben
  beide auf ihrem Stand
- Im Bearbeiten-Dialog steht neben dem Portionen-Feld „+ Name" (reicht die angepasste Portion
  nachträglich weiter) und eine Zeile tiefer neben der Menge in Gramm **🛒 Einkauf** — bei
  einem Rezept dessen Zutaten, heruntergerechnet auf die eingetragenen Portionen. Die Reihe
  der Vielfachen darüber bleibt davon unberührt
- Eine Zeile **Gewicht** unter den Ringen: der Wert des Tages, der Trend in einem Satz
  und ein Knopf zum Wiegen. Für einen Tag ohne Messung steht der letzte bekannte Wert
  zurückgenommen da („zuletzt Do., 04.09."), damit niemand ihn für die heutige Zahl hält
- Unter den Mahlzeiten drei gleich breite Knöpfe in **einer** Reihe: Planen, Screenshot,
  „Was geht noch?". Vorher lagen fünf Aktionen an drei Stellen und die Reihe brach in 2+1
  um. Die Kamera ist dorthin gezogen, wo das Eintragen ohnehin lebt (der +-Knopf), die
  Auswertung steht am Kopf der Nährwertkarte — bei den Zahlen, um die es geht
- Die Mahlzeitengruppen zeigen **kcal und Netto-KH** neben dem Namen; Fett und Eiweiß
  kommen beim Antippen der Gruppenzeile. Vorher standen vor dem ersten Lebensmittel
  sechzehn Zahlen. In den Zeilen entfällt „0 g KH", wo nichts drin ist
- „Screenshot": rendert die gesamte Seite als Bild (auch die Teile außerhalb des Bildschirms)

#### Essen für die nächsten Tage planen
„🗓️ Planen" stellt einen Vorschlag für einen bis vier Tage zusammen. Welche Mahlzeiten
geplant werden, wählst du selbst — wer mittags nur am Wochenende isst, wählt Mittag ab; die
Auswahl bleibt für das nächste Mal gemerkt.

- Der Vorschlag entsteht **aus dem, was da ist**: den eigenen Rezepten, den Favoriten und dem,
  was in den letzten acht Wochen wirklich gegessen wurde — jeweils zu der Tageszeit, zu der es
  sonst auf dem Tisch steht. Es wird nichts erfunden, und genau deshalb stimmen die Nährwerte:
  jede Zahl stammt aus einem eigenen Rezept oder einem gescannten Etikett.
- Vier Größen, jede mit ihrer eigenen Art von Vorgabe — und das steht auch unter jedem Tag:
  - **Netto-KH** sind eine harte Grenze. Ein Tag darüber wird gar nicht erst vorgeschlagen.
  - **Fett** ist ebenfalls eine Grenze, kein Ziel: darunter zu bleiben ist kein Mangel.
  - **Eiweiß** ist die Zahl, die getroffen werden soll, mit zehn Gramm Spielraum nach oben
    wie nach unten. Außerhalb davon wiegt zu wenig schwerer als zu viel.
  - **Kalorien** sind der Rahmen.

  Fett war zwischenzeitlich als Zielwert dabei, mit Abweichung in beide Richtungen. Das war
  doppelt gezählt — bei festen Kalorien, Kohlenhydraten und Eiweiß ergibt es sich aus
  `kcal = 4·KH + 4·Eiweiß + 9·Fett` von selbst — und es zog jeden Plan ein Stück ins Fettere,
  weil mehr Fett die billigste Art war, die Fettnote zu senken. Und als bloßer Aufschlag
  gemessen, lag es an 52 von 120 gewürfelten Tagen trotzdem über der Grenze: Fettgrenze und
  Eiweißziel bedingen sich bei festen Kalorien gegenseitig, der Motor tauschte dann eben.
  Eine Grenze, die in 43 % der Fälle nachgibt, ist keine.
- Die vorgeschlagene Menge orientiert sich an der **üblichen** Portion (dem Median deiner
  bisherigen), nicht an der zuletzt eingetragenen — sonst würde aus einer großzügig
  bestätigten Planportion über ein paar Runden die neue Normalportion.
- **Was zu welcher Tageszeit passt, zählt kräftig mit.** Wie sehr etwas zu einer Mahlzeit
  gehört, wird aus dem Verlauf geglättet geschätzt: was dreißigmal abends auf dem Tisch stand,
  gilt als Abendessen, was zweimal irgendwo auftauchte, bleibt offen. Der Vorschlag zahlt einen
  spürbaren Aufschlag für alles, was zu dieser Tageszeit sonst nicht vorkommt — sonst gewinnt
  am Ende doch die Avocado zum Frühstück, weil sie energetisch am besten passte. Gemessen über
  800 gewürfelte Tage sank der Anteil solcher Fehlgriffe am Abendessen von 6,9 auf 0,6 %, und
  die Zielwerte wurden dabei nicht schlechter, sondern besser getroffen.
- Jede Zeile lässt sich einzeln neu würfeln („🔄"), ohne den Rest des Tages anzufassen.
- **Mit hinterlegtem Gemini-Schlüssel** kann der Vorschlag verfeinert werden. Auch dann gilt:
  das Modell wählt aus derselben Liste aus, die App rechnet. Zurück kommen nur Verweise und
  Mengen — kein Gericht, das es nicht gibt, und keine geschätzte Kalorienzahl.
- „🛒 Zutaten" legt alles Nötige zusammengefasst auf die Einkaufsliste; gleiche Zutaten
  addieren sich über die Tage.

Ein übernommener Plan ist **keine eigene Datenart**, sondern derselbe Mahlzeiten-Eintrag wie
sonst, nur als vorgemerkt markiert. Er zählt in den Ringen mit — dafür plant man ja — und ist
überall daran erkennbar: getönte Zeile, ein Haken statt des Pfeils, und ein Hinweis unter den
Ringen. Beim Essen bestätigt man ihn mit einem Tipp (je Zeile oder „✓ gegessen" für die ganze
Mahlzeit); danach ist es ein Eintrag wie jeder andere. Solange er unbestätigt ist, steht das
auch in der Auswertung und im KI-Bericht dabei.

#### Gewicht — und ob das Defizit wirkt

Die App rechnet ein Kaloriendefizit aus und friert die Zielwerte jedes Tages ein. Was
lange fehlte, war die Gegenprobe: kommt davon etwas auf der Waage an? Dafür gibt es eine
eigene Datenart — **ein Wert je Person und Tag**, optional mit Körperfettanteil.

- Eingetragen wird von der Startseite (die ganze Gewichtszeile ist der Knopf) oder aus der
  Auswertung heraus. Zweimal am selben Tag gewogen heißt: der zweite Wert ersetzt den
  ersten. Es gibt keine zwei Gewichte für einen Morgen, auch nicht nach einem Abgleich
  zwischen zwei Geräten.
- **Der Dialog kann alles an einem Ort: eintragen, nachtragen, ändern, löschen.** Oben ein
  Datumsfeld (nichts in der Zukunft — die Waage kann das nicht wissen), darunter Gewicht
  und optional Körperfett, darunter die letzten acht Messungen. Ein Tipp auf eine Zeile
  lädt sie ins Formular, das ✕ daneben löscht sie — mit „Rückgängig" in der Snackbar
  statt einer Sicherheitsfrage, die bei acht Zeilen achtmal im Weg stünde. Wer sich Werte
  notiert hat, trägt sie hier der Reihe nach nach; bei einem nachgetragenen Tag bleibt das
  Gewichtsfeld leer statt einen Vorschlag zu raten.
- Der Trend ist eine **Ausgleichsgerade durch alle Messungen der letzten 28 Tage** (30 in
  der Auswertung), keine Differenz zwischen zwei Tagen. Wasser, Glykogen und Salz bewegen
  den angezeigten Wert um ein bis zwei Kilo — zwei Messungen voneinander abzuziehen misst
  vor allem das.
- **Genannt wird eine Rate erst ab drei Messungen über mindestens zwei Wochen.** Darunter
  steht da, was noch fehlt. Aus „gestern 88,9, heute 88,4" ließe sich rechnerisch
  „−3,5 kg pro Woche" machen; das wäre eine Zahl ohne Deckung.
- Daneben steht, **was das eingestellte Defizit rechnerisch bringen müsste** (Faustzahl
  7700 kcal je Kilo) und ob der gemessene Verlauf dazu passt. Weicht beides deutlich
  voneinander ab, stimmt eine der Annahmen nicht — meist die geschätzten Portionsgrößen
  oder der Aktivitätsgrad.
- Die Auswertung zeigt den Verlauf als Diagramm: die Messpunkte samt Verbindungslinie und
  die Ausgleichsgerade gestrichelt darüber. Eine Lücke von mehr als einer Woche wird nicht
  überbrückt — eine gerade Linie über drei ungewogene Wochen behauptet einen Verlauf, den
  niemand gemessen hat.
- Der Wert wandert in das Profil, wenn er der jüngste ist: **daraus rechnet die App ab dann
  ihre Zielwerte.** Der Dialog sagt vorher, was sich dadurch am Kalorienziel ändert. Ein
  nachgetragener Tag von letzter Woche tut das nicht — er beschreibt die Vergangenheit.
  Umgekehrt gilt dasselbe: wer das Gewicht im Profil ändert, trägt damit die Messung von
  heute ein, sonst liefen Rechnung und Kurve auseinander.
- Der Gewichtsverlauf steht auch im Textbericht für die KI-Analyse, samt der Frage, ob
  Rechnung und Waage zueinander passen.

**Die Ampel bewertet eine Portion, nicht 100 g.** Die Grenzwerte (5 g grün, 10 g gelb bei
Keto) stehen neben einem Tagesbudget von rund 20 g — eine Portion mit 5 g ist ein Viertel des
Tages, und das soll der Punkt sagen. Rezepte wurden von jeher so bewertet; Produkte ziehen
nach, statt dass zwei Listen in derselben App zwei Maßstäbe anlegen. Die Nährwerte werden
unverändert **je 100 g** eingetragen und gespeichert, nur die Ampel rechnet um; ohne
hinterlegte Portionsgröße bleibt es bei 100 g. Über der Zeile steht aufgeklappt, worauf sich
der Punkt bezieht. In der eingebauten Tabelle ändern sich dadurch 38 von 110 Einträgen: 31
werden besser (Gewürze, Nüsse, Mehle), 7 schlechter — 150 g Brokkoli sind 6 g Netto-KH, und
das ist zu Recht gelb.

Beim Speichern eigener Werte rechnet die App nach: passen die Kalorien nicht zu Fett,
Kohlenhydraten und Eiweiß (mehr als 20 % daneben), fragt sie einmal nach und nennt die
häufigste Ursache — Werte für ein Stück statt für 100 g. Aufgehalten wird niemand, ein
zweites Tippen speichert. Eine nackte Zahl im Feld Portionsgröße wird zu „30 g" ergänzt;
sonst stand dort etwas, das die App nicht lesen konnte, und das Portionen-Feld blieb ohne
Begründung weg.

Beim Eintragen stehen **Portionen und Gramm** nebeneinander, sobald das Produkt eine
Portionsgröße hat. Hat es keine — bei Open Food Facts die Regel —, fragt „In Portionen
eintragen" einmal nach dem Gewicht einer Portion und merkt es sich beim Produkt (als eigene
Wertekorrektur, die der Abgleich mitnimmt).

### Scannen & Suchen
- Barcode über die Kamera: nutzt die native `BarcodeDetector`-API, sonst ZXing als Rückfall
- Namenssuche über Open Food Facts, eine eingebaute Tabelle gängiger Grundnahrungsmittel
  (110 Einträge, darunter 22 Gewürze und Kräuter mit 5-g-Portion). `test/lebensmitteltabelle.test.mjs`
  prüft die Tabelle: Bestandteile ≤ 100 g je 100 g, Zucker in den Kohlenhydraten, gesättigtes
  Fett im Fett, und die Kalorien gegen Atwater. Kakao ist die dokumentierte Ausnahme — die USDA
  rechnet ihn mit eigenen Faktoren
- Die Trefferliste ist **eine Karte mit Trennlinien** statt einer Karte je Treffer — zwanzig
  gerahmte Kästchen untereinander waren zwanzigmal Rand und Schatten für eine Liste, die man
  überfliegt
- Suchfeld und Barcode-Feld haben die Form der Felder in den Listen (Pille, Ikon innen bzw.
  runder Knopf daneben) und stehen frei statt in einer eigenen Karte. Die weggefallenen
  Beschriftungen stehen als `aria-label` am Feld — sichtbar sagt es der Knopf darüber
  (offline) und die selbst angelegten Produkte. Die Trefferliste zeigt Bezeichnung und Marke;
  Einträge ohne jede Nährwertangabe bleiben draußen
- Die Suche filtert auf in Deutschland erhältliche Produkte und wiederholt bei Serverfehlern
  bis zu dreimal. Beides ist nötig, nicht Kosmetik: gemessen kam nur jede vierte Anfrage beim
  ersten Versuch durch, und ohne Länderfilter waren von fünfzehn „Gouda"-Treffern zwei hier
  überhaupt zu kaufen. Antwortet Open Food Facts gar nicht, steht das da — statt eines stillen
  „keine Treffer"
- Keto-Ampel je 100 g mit frei einstellbaren Grenzwerten, Portionsbezug und Anteil am Tagesziel
- Warnhinweise bei zuckerhaltigen Zutaten, Hinweis auf Zuckeralkohole
- Plausibilitätsprüfung: passt die kcal-Angabe nicht zu Fett/KH/Eiweiß, wird das gemeldet
- Ballaststoff-Schalter je Produkt (EU- vs. US-Etikettkonvention)
- Eigene Produkte anlegen oder fehlerhafte Werte korrigieren — eigene Angaben haben ab dann
  immer Vorrang
- **Selbst erfasste Produkte an Open Food Facts zurückgeben** (optional, eigenes Konto nötig):
  ein Knopf am einzelnen Produkt, der vorher zeigt, was genau gesendet würde. Nie automatisch,
  nie mit den erfundenen Barcodes für Produkte ohne Scan, nie ohne Nährwerte

### Tellerfoto (optional, Gemini-Schlüssel nötig)
Für unterwegs, wo es keinen Barcode gibt: über „Eintragen → 📸 Teller" fragt die App zuerst,
ob **aufgenommen oder aus der Galerie gewählt** werden soll — auf das Handy ist dabei kein
Verlass, je nach Android-Fassung und Browser öffnet es sonst ungefragt nur eines von beidem.
Ein hier aufgenommenes Foto wird nur ausgewertet und landet **nicht** in der Galerie des
Handys; das lässt sich von einer Webseite aus nicht ändern. Wer es behalten will, fotografiert
mit der Kamera-App und wählt es anschließend über „Aus Galerie".

Gemini schätzt aus dem Bild die **einzelnen Bestandteile** — Fleisch, Beilage, Soße, Salat
getrennt — samt Gewicht und Nährwerten, dazu ein Satz, was es zu sehen glaubt.

Der Punkt ist der Schritt davor: eingetragen wird erst nach dem Prüfen. Jeder Posten lässt
sich umbenennen, in der Menge korrigieren oder löschen. **Wo die Erkennung selbst unsicher
ist, sagt sie das und bietet ihre Alternativen zum Antippen an** — glasierte Putenstreifen
sehen nun einmal aus wie Garnelen, und eine App, die sich in so einem Fall stillschweigend
festlegt, trägt Falsches ein, ohne dass es jemand merkt. Die Auswahl bleibt danach stehen,
damit ein Fehltipp nicht bedeutet, den Namen von Hand schreiben zu müssen.

Was ein Foto grundsätzlich nicht zeigt — Öl in der Pfanne, Zucker in einer dunklen Soße —,
benennt die Antwort als Hinweis, statt Genauigkeit vorzutäuschen. Die Werte sind Schätzungen:
gut genug für „passt das grob ins Budget", keine Etikett-Genauigkeit. Das Foto selbst wird
nur zur Auswertung verschickt und nicht gespeichert.

### Start
- Tagesstreifen, Nährwert-Ringe, Gewichtszeile, die Mahlzeiten des Tages
- Neben „Auswertung" steht der Schnellscan (Kamera). Er war beim Umstieg von Emoji auf
  gezeichnete Ikonen versehentlich verschwunden
- **Zukünftige Tage sind anwählbar** (Planung für morgen) und sehen jetzt auch so aus. Sie
  standen in der Linienfarbe `--text-faint` — 1,49:1 Kontrast, also wie ein abgeschalteter
  Knopf, was die Planung praktisch versteckte
- „Gewicht" stand als einzige Stelle der App in `--sage` (3,73:1). Jetzt normale Textfarbe
- **Schritte mit Partner-Vergleich**: beide Profile des Haushalts nebeneinander, Balken im
  Verhältnis zueinander (kein Schrittziel — das hat niemand eingestellt, 10.000 zu behaupten
  wäre eine erfundene Vorgabe). Fehlt ein Wert, nennt die Zeile die Lücke statt einen
  Rückstand zu behaupten.

  **Eingetragen wird von Hand, und das ist keine Bequemlichkeit.** Eine Website kann keinen
  Schrittzähler lesen: dafür gibt es keine Web-Schnittstelle, und eine PWA läuft nicht im
  Hintergrund, kann also auch nichts selbst mitzählen. Health Connect ist laut
  Android-Dokumentation ausdrücklich gerätezentriert und nur über das Android-SDK erreichbar;
  die Google-Fit-REST-Schnittstelle, die ein Server hätte abfragen können, wird „only be
  supported until the end of 2026". Die Tabelle `schritte` ist deshalb so gebaut, dass eine
  Automatisierung auf dem Handy später an dieselbe Stelle schreiben kann, ohne dass sich an
  der App etwas ändert.

Gemessene Kontraste (WCAG AA, 4,5:1 für Text unter 18,66 px fett): geprüft wurden alle
Bildschirme in Hell und Dunkel. Was bleibt: **Grün auf Weiß liegt bei 4,32:1, grüner Text
auf hellem Grund bei 3,91:1.** Das zu beheben hieße, `--accent` einen Hauch dunkler zu
stellen — und das änderte auch die Ringe auf der Startseite.

### Listen
- Favoriten, No-Go, Verlauf und Einkaufsliste
- Eine Listenzeile zeigt Name und Marke, sonst nichts. **Die Nährwerte stehen in den vier
  Kacheln, die ein Tipp aufklappt** — je 100 g, dazu drei gleich breite Knöpfe: Eintragen,
  Werte, Entfernen. Vorher standen kcal und Netto-KH doppelt (in der Zeile *und* in den
  Kacheln), und „Eintragen" war so breit wie die halbe Karte, während Bearbeiten und
  Entfernen unbeschriftete 19-Pixel-Ziele daneben waren
- **Einkaufszeilen tragen eine Menge, wenn sie aus einem Rezept kommen** („Rinderhack · 600 g",
  „Eier · 4 Stk"). Handeinträge bleiben reiner Text. Kommt dieselbe Zutat noch einmal aus
  einem Rezept, wird die Menge zur offenen Zeile addiert statt eine zweite anzulegen;
  erledigte Zeilen zählen dabei nicht. Nur Gramm oder Stück — „EL" oder „Packung" ließen
  sich nicht zusammenzählen (`js/einkauf.js`, Server-Spalten `menge`/`einheit`)
- **Mengen beim Eintippen werden abgetrennt**: „2x Flammkuchenteig", „500g Quark", „1,5 kg
  Hack", „3 Eier", „2 Becher Sahne", „Milch 1 l" oder „Eier (6 Stk)" werden zu Name plus Menge
  (Gramm, Milliliter oder Stück; Verpackungswörter zählen als Stück). Steht die Sache schon
  offen auf der Liste, wird addiert statt eine zweite Zeile angelegt. Nicht zerlegt werden
  „10er Eier", „Cola Zero 1" oder „Kleenex 2" — eine nackte Zahl am Ende gehört oft zum
  Namen. Ältere Einträge mit Menge im Namen werden nur für die Anzeige zerlegt und erst beim
  nächsten Ergänzen bereinigt. Anlass war die Abteilungs-Zuordnung: sie merkt sich den
  Namen, und mit Menge darin galt sie nur für genau diesen Text
- **Nach Abteilung im Laden sortieren** (mit Gemini-Schlüssel): „Mit KI nach Abteilung
  sortieren" schickt die offenen Artikel ohne bekannte Abteilung an Gemini, das jeden einer
  festen Liste zuordnet (Obst & Gemüse, Brot, Milch/Eier, Käse, Fleisch, Fisch, Tiefkühl, …,
  Drogerie). Die offenen Artikel stehen danach in Gruppen in Ladenreihenfolge, neue Artikel
  oben unter „Noch nicht sortiert". **Langer Druck auf einen Artikel** ändert seine Abteilung
  von Hand. Gemerkt wird die Zuordnung „Artikelname → Abteilung" auf diesem Gerät
  (`js/abteilung.js`), nicht am Listeneintrag: so kostet „Milch" nächste Woche keinen
  KI-Aufruf, und das Sortieren schreibt keine Einträge um — sonst könnte es im Laden einen
  Haken überschreiben, den das andere Handy gerade gesetzt hat. Preis: die Zuordnung
  wandert nicht mit zum anderen Handy
- Der Einkaufswagen setzt ein Produkt direkt auf die Einkaufsliste — in den Favoriten wie
  im Verlauf
- Beim Eintippen bleibt der Fokus im Feld: Wort, Enter, Wort, Enter. Vorher zeichnete jedes
  Hinzufügen den ganzen Reiter neu, das Feld war ein neues Element und am Handy klappte die
  Tastatur zu
- Zeilen sind einzeilig und 52 px hoch statt 64: in den anderen Listen tragen die 64 px zwei
  Zeilen (Name und Marke), hier steht nur der Artikel. Der Löschknopf bleibt 44 px hoch, er
  wurde nur aus dem Polster geholt. Zu langer Text wird abgeschnitten (vollständig im `title`)
- Der Einkauf hat **dasselbe Format wie die drei anderen Reiter**: eine Karte je Gruppe
  (Offen, Erledigt) mit Zeilen darin, gleiche Polster, gleiche Schriftgröße, gleicher Radius.
  Er hatte vorher eine eigene, zweite Fassung derselben Idee — höhere Zeilen, größere Schrift,
  eckigere Karte. An der Stelle der Ampel steht hier der Haken, und weil der Text von Hand
  eingetippt wird, darf er umbrechen statt abgeschnitten zu werden
- Das Feld „Artikel hinzufügen" hat die Form des Suchfelds der anderen Reiter: dieselbe Pille
  an derselben Stelle, mit Plus statt Lupe
- Der Verlauf fasst den Zeitraum in **einer Zeile** zusammen statt in einem 2×2-Raster aus
  Kacheln: vier einstellige Zahlen brauchten mehr Platz als der Verlauf darunter. Seine
  Zeilen zeigen Uhrzeit und Marke; die bekannten Netto-KH stehen aufgeklappt in den
  Kacheln, wo vorher gar nichts stand
- Auswertung über 30 Tage: Durchschnitte, Tage im Ziel, längste Serie, Gewichtskurve mit Trend
- **Ein Balken je Tag** statt zweier Diagramme: die Höhe sagt, wie viel vom kcal-Ziel der Tag
  ausmacht, die Schichtung, woraus die Kalorien kamen (Fett / Eiweiß / KH). Vorher standen dort
  ein Streifen aus 30 Ja/Nein-Balken und darunter ein Liniendiagramm — beide zeigten die
  Kohlenhydrate, keines die Verteilung, und die ist bei dieser Ernährungsform die Frage.
  Tage über dem KH-Limit bekommen einen Deckel in Rot; die Farbe allein trägt die Aussage
  nicht, der Deckel steht mit seinem Namen in der Legende
- Die drei Farben sind gegen Farbfehlsichtigkeit geprüft (ΔE 21 bzw. 19 bei Deuteranopie).
  Grün und das Oliv der App lagen bei ΔE 2 — für einen Teil der Menschen dieselbe Farbe.
  Dunkel bekommt eigene, dunklere Stufen derselben Töne
- **Einzelne Tage stehen in Wochen**: eine Zeile je Kalenderwoche mit den Ø-Werten und „5/7 im
  Ziel", ein Tipp klappt die Tage auf. Aus rund 30 Zeilen werden fünf; die Seite ist damit
  1200 statt 3000 Pixel lang
- **Warengruppen als Auswahlleiste** über der Liste: Fleisch, Käse, Gemüse, Gewürze …, jede
  mit ihrer Anzahl. Gepflegt wird dabei nichts — für die eingebaute Tabelle sind die
  Abschnitte der Datei die Gruppe, für alles andere rät `js/kategorie.js` über den Namen.
  Die Reihenfolge der Regeln ist die halbe Miete („Thunfisch in Sonnenblumenöl" ist Fisch,
  kein Öl); jede Vertauschung, die bei einer Probe über 102 echte Favoriten auffiel, steht
  als Beispiel in `test/kategorie.test.mjs`. Ohne Hinweis im Namen bleibt ein Eintrag
  „Sonstiges" — lieber ehrlich unsortiert als falsch einsortiert
- **Favoriten stehen nach Verwendung**: was in den letzten 90 Tagen am häufigsten eingetragen
  wurde, steht oben. Bei über hundert Einträgen lagen die acht Sachen des Alltags vorher
  irgendwo in der Reihenfolge des Merkens
- Textbericht für eine Analyse durch ein Sprachmodell (kopieren oder teilen)

Karten haben überall dieselbe Form (18er Radius, 15er Polster). Die alte `.card` mit 12er
Radius kam nur noch in Scan, Rezepten und Profil vor und fiel dort aus der Seite heraus.

### Planen & Einstieg
- Im Planer sind „Wie viele Tage" und „Ab wann" **dieselbe Form** (Segmentwahl) — beides ist
  eine Wahl unter mehreren, stand aber in zwei verschiedenen Formen untereinander. Chips
  bleiben den Mahlzeiten vorbehalten, wo man mehrere anhaken darf
- Die Geschlechtswahl im Einstieg ist dieselbe Segmentwahl statt zweier 46-px-Knöpfe, die
  als lautestes Element mehr Gewicht hatten als die Eingaben darunter
- Einheiten mit Abstand: „170 cm", „70 kg" — wie überall sonst in der App

### Rezepte
- Zutaten per Suche, Barcode-Scan oder von Hand; Nährwerte pro Portion und gesamt
- Eine Zutatenzeile zeigt kcal und Netto-KH, sonst nichts. Der Gewichtsanteil („46% des
  Gewichts") stand vorher in jeder Zeile und wurde dabei regelmäßig abgeschnitten — er ist
  aus Gramm und Gesamtgewicht ablesbar. **Warm eingefärbt ist nur noch die eine Zutat, die
  die Kohlenhydrate treibt**; vorher war jede Zutatenzeile orange und die Liste sah aus wie
  lauter Warnungen
- Aufgeklappt hat eine Zutat dieselben drei Knöpfe wie eine Listenzeile: Menge, Werte,
  Entfernen — statt zweier unbeschrifteter Bildchen neben einem breiten Knopf
- Die Fußzeile eines Rezepts (Einkauf, Kochbuch, Löschen) liegt in einem Raster, das nicht
  breiter werden kann als der Bildschirm. Vorher war die Rezeptseite auf einem 390-px-Gerät
  467 px breit und ließ sich seitwärts schieben
- Import aus Text oder Foto (Texterkennung mit Tesseract, optional zusätzlich per Gemini).
  Tesseract legt seinen Worker über eine `blob:`-URL an und übersetzt sein Rechenwerk als
  WebAssembly — die CSP in `index.html` muss beides erlauben (`worker-src … blob:` und
  `script-src … 'wasm-unsafe-eval'`), sonst scheitert die Erkennung stumm. `test/csp.test.mjs`
  hält das fest; `'unsafe-eval'` bleibt verboten, das Kochbuch behält seine enge CSP
- Emoji vor einer Zutat („🥩 300g Rinderhack", auf TikTok und Instagram die Regel) werden von
  der Texterkennung zu Zeichensalat und fielen durch den Parser. Er entfernt jetzt bis zu
  sechs Sonderzeichen vor dem ersten Buchstaben; Zeilen ganz ohne Buchstaben sind keine Zutat
- Portionsgewicht wird aus den Zutatenmengen abgeleitet („1 P. (240 g)")
- **Zutaten auf die Einkaufsliste** — mit der Rückfrage „Wie oft kochen? 1× 2× 3× 4×" und
  einer Vorschau der Posten. Jede Zutat geht mit ihrer Menge auf die Liste (Gramm, oder Stück,
  wenn die Zutat eine Stückzahl hat); 2× verdoppelt alles
- Eine Zutat kann neben Gramm eine **Stückzahl** tragen („4 Eier"): sie steht im Zutaten-
  Editor als eigenes Feld, der Import setzt sie aus „2 Eier"/„3 Stk" selbst. Gerechnet wird
  weiter mit Gramm — die Stückzahl ist nur fürs Einkaufen. Zum Kochbuch fährt sie im
  `mengentext` der Zutatenzeile mit („4 Stk")
- **Teilen aus TikTok:** die installierte App taucht in Androids Teilen-Menü auf
  (`share_target` im Manifest). Der geteilte Link geht an die Edge Function `tiktok-rezept`,
  die nur die Videobeschreibung holt (kein Video). Daraus entstehen Name, Portionen, Zutaten
  und Zubereitungsschritte — mit Gemini-Schlüssel erkennt das Modell alles in einem Zug,
  ohne Schlüssel zerlegt `js/tiktok.js` den Text an den Emoji-Aufzählungszeichen („🍕 1
  Pizzateig 🐄 300 g Hack"), Mengenangaben und Satzenden; Tastenkappen-Ziffern („1️⃣") gelten
  als Schrittnummern.
  Die Zutaten landen in der bekannten Prüfansicht, erst „Zutaten übernehmen" schreibt sie
  ins Rezept; Zubereitung und Quelle stehen sofort im Rezept und gehen mit ins Kochbuch.
  KI und Textzerlegung laufen beide; je Teil zählt das vollständigere Ergebnis (Gemini
  lieferte zum selben Video einmal zehn Schritte ohne Zutat, dann eine Zutat ohne Schritt).
  Der letzte Import liegt als **Diagnose** unter Profil → KI zum Kopieren oder Teilen:
  geteilter Link, Beschreibung von TikTok, rohe Gemini-Antwort samt finishReason und
  Token-Verbrauch, und welcher Teil woher kam.
  Grenzen: TikTok wirft die Zeilenumbrüche der Beschreibung weg, Mengen im gesprochenen
  Video stehen nirgends — dann hilft nur Abtippen. Funktioniert nur mit angemeldetem
  Abgleich (die Funktion verlangt die Haushalts-Sitzung) und in der installierten App
- Rezepte einzeln exportieren, teilen und importieren — ohne den Rest der Daten
- „📖 Im Kochbuch öffnen": übergibt ein Rezept an das Kochbuch (siehe unten) und springt direkt
  zu dessen Ansicht dort, wo sich Zubereitung, Fotos und mehr ergänzen lassen

### Profil
- Körperdaten, Aktivitätsgrad, Ziel und Defizit; Zielwerte nach Mifflin-St Jeor bzw.
  Katch-McArdle (bei angegebenem Körperfettanteil). Das Gewicht hier zu ändern trägt
  zugleich die Messung von heute in den Verlauf ein
- Ernährungsform steuert die Ampel-Standardwerte, alles bleibt frei editierbar
- Erscheinungsbild je Profil (System/hell/dunkel)
- Export, Import und Teilen der Daten
- **Alle fünf Abschnitte tragen dieselbe Überschrift**: kleine graue Versalien über der
  Karte. „Erscheinungsbild" und „Nährwert-Diagramm" standen vorher als 16-px-Überschrift
  *in* der Karte und waren damit lauter als die Abschnitte darüber
- Die Blätter (Körperdaten, Ziel & Aktivität, …) benutzen die Überschriftenklasse aller
  anderen Blätter der App statt einer viermal wiederholten Inline-Auszeichnung

Eine zweite Person legt ihr Profil auf **ihrem eigenen Handy** an; über den Abgleich kommt
es auf beide Geräte. Einen Knopf „Profil anlegen" gibt es bewusst nicht. — siehe unten
- Optionaler Gemini-Schlüssel für die KI-gestützte Rezepterkennung
- Optionales Open-Food-Facts-Konto, um eigene Produkte zurückzugeben
- Synchronisierung, Speicherweg, KI-Erkennung und Open Food Facts liegen als vier Zeilen
  zusammen, jede mit ihrem aktuellen Stand

### Zielwerte werden eingefroren
Änderst du heute dein Gewicht oder dein Defizit, ändert das **nicht** rückwirkend die
Bewertung vergangener Tage: für jeden Tag wird ein Schnappschuss der damals gültigen
Zielwerte gespeichert. Dasselbe gilt für eingetragene Mahlzeiten — sie behalten die
Nährwerte, die beim Eintragen galten, auch wenn ein Rezept später korrigiert wird.

---

## Kochbuch

Unter [`kochbuch/`](kochbuch/) liegt eine zweite, eigenständige PWA:
**→ [will-tech-cmd.github.io/keto-dashboard/kochbuch](https://will-tech-cmd.github.io/keto-dashboard/kochbuch/)**

Anders als das Keto-Dashboard ist das Kochbuch bewusst **online und mit Konto** — dafür lässt
es sich vom Handy aus schreiben und ist sofort auf beiden Geräten sichtbar. Es ergänzt Rezepte
um Zubereitungsschritte, Fotos, Zeiten, Schwierigkeit, Kategorien, Bewertung und Kommentare.

- **Backend:** [Supabase](https://supabase.com) (Postgres + Storage), Projektregion eu-west-2.
  Row-Level-Security lässt nur angemeldete Zugriffe zu; ohne Anmeldung ist keine Zeile lesbar.
- **Anmeldung:** ein gemeinsames Zugangswort für ein einziges Konto — die Registrierung neuer
  Konten ist im Projekt gesperrt. Einmalig wird nach eurem Namen gefragt (rein lokal
  gespeichert), damit Einträge und Kommentare erkennen lassen, von wem sie stammen.
- **Fotos** liegen in einem öffentlich lesbaren Storage-Bucket unter nicht erratbaren
  Zufallspfaden — kein Anmelde-Umweg beim Anzeigen, dafür kein echter Zugriffsschutz für wer
  den Pfad kennt.
- **Übernahme aus dem Keto-Dashboard:**
  - **Automatisch, sobald dort die Online-Synchronisierung aktiv ist:** das Kochbuch liest bei
    jedem Start alle Rezepte aus demselben Sync-Datensatz (`keto_sync_state`) und legt neue an
    bzw. aktualisiert geänderte — ganz ohne Klicken, auf jedem angemeldeten Gerät. Ein
    Zeitstempel je Rezept (`keto_updated_at`) sorgt dafür, dass unveränderte Rezepte dabei
    nicht unnötig neu geschrieben werden.
  - **Manuell**, für den Fall ohne aktivierte Synchronisierung: über den Knopf „📖 Im Kochbuch
    öffnen" im Rezept-Editor (nur auf demselben Gerät/Browser, da direkt aus dessen
    `localStorage` gelesen wird) oder über eine exportierte Rezept-Datei (Profil → „Nur
    Rezepte") — das ist der Weg fürs zweite Handy.
  - In beiden Fällen gilt: ein erneuter Import aktualisiert nur Zutaten und Nährwerte;
    Zubereitung, Fotos und Notizen bleiben erhalten.
  - **Auf dem bisherigen Speicherweg läuft die Übernahme nur in eine Richtung.** Änderst du
    im Kochbuch eine Zutat, erfährt die Keto-App davon nichts — und der nächste Abgleich von
    dort ersetzt die Zutatenliste wieder durch ihre eigene. Zutaten gehören dann in die
    Keto-App; Zubereitung, Fotos, Bewertung und Kommentare ins Kochbuch.
  - **Mit dem neuen Speicher (siehe unten) fällt das weg:** Rezepte wandern samt Zutatenliste
    in beide Richtungen, und der automatische Rezept-Import des Kochbuchs hält sich dann
    zurück, damit nicht zwei Stellen dieselben Zeilen schreiben.
- **Titelbilder:** Rezepte ohne Foto bekommen eine erzeugte Kachel — ein Farbverlauf, der aus
  dem Titel gerechnet wird (dasselbe Rezept also überall dieselbe Kachel), und ein Symbol nach
  Art des Gerichts. Sobald ein echtes Foto hochgeladen ist, tritt sie zurück.
- **Beim Kochen:** Die Zubereitungsschritte lassen sich einzeln abhaken, und „Bildschirm
  anlassen" hält das Display wach — im aktiven Zustand farbig, damit man es aus einem Meter
  Abstand sieht.
- **Zurück zur Einkaufsliste:** „Zutaten → Einkaufsliste" im Kochbuch legt die Namen in einer
  kleinen Übergabe-Inbox ab, die das Keto-Dashboard beim nächsten eigenen Start abholt.
- **Offline:** Lesen funktioniert mit dem zuletzt bekannten Stand (eigener Service Worker,
  eigener Cache). Schreiben braucht eine Verbindung — kein Offline-Sync in dieser Version.
- Details zu Datenmodell, RLS-Policies und Architektur: Kommentare in `kochbuch/js/api.js` und
  die Migration `kochbuch_init` im Supabase-Projekt.

---

### Zubereitung aus der Keto-App

Ein Rezept, das aus TikTok in die Keto-App kam, bringt Zubereitungsschritte und den Link
mit. Beim Übernehmen ins Kochbuch (automatisch im klassischen Abgleich, sonst über „Im
Kochbuch öffnen") landen die Schritte in `kochbuch_schritte` und der Link in den Notizen —
**aber nur, solange im Kochbuch noch keine Schritte stehen.** Die Zubereitung wird im
Kochbuch gepflegt; wer sie dort umformuliert hat, soll sie beim nächsten Abgleich nicht
wieder in der TikTok-Fassung vorfinden. Die Notizen werden nur beim Anlegen geschrieben.

## Daten, Abgleich und Datenschutz

**Das Keto-Dashboard selbst:** standardmäßig kein Server, kein Konto — alles liegt im
Browser (im `localStorage`, mit dem neuen Speicher in IndexedDB). Die Online-Synchronisierung (siehe unten) ist eine bewusste,
abschaltbare Ausnahme davon, genau wie das Kochbuch.

- **Export/Import/Teilen** im Profil-Tab schreibt bzw. liest eine JSON-Datei. Der
  Produkt-Cache bleibt draußen — er lässt sich jederzeit nachladen und macht den Großteil
  der Dateigröße aus.
- **Import führt zusammen statt zu ersetzen.** Vor dem Einspielen zeigt ein Dialog mit
  echten Zahlen, was dazukommt und was ein Ersetzen kosten würde. Vereinigt wird über die
  IDs (Zufalls-UUIDs, deshalb verlustfrei). Löschungen (Mahlzeit, Wasser, Rezept,
  Einkaufslisten-Eintrag, Favorit/No-Go, Gewicht) werden dabei als solche vermerkt (`tombstones` im
  Zustand) — sonst würde ein Merge sie aus der jeweils anderen, noch ahnungslosen Seite immer
  wieder aufleben lassen, was bei der automatischen Online-Synchronisierung sofort auffiele.
  Bei allem, was sich nachträglich bearbeiten lässt (Menge/Zeitpunkt einer Mahlzeit, Haken auf
  der Einkaufsliste, nachgefüllte Nährwerte bei Favoriten/No-Go, Rezepte, eingefrorene
  Tagesziele, Profileinstellungen), gewinnt die zeitlich neuere Fassung (`updatedAt` bzw.
  `frozenAt`) — bei abweichenden Profileinstellungen wird zusätzlich nachgefragt, falls beide
  Seiten gleichzeitig und ohne Zeitstempel geändert wurden.
- Vor jedem manuellen Import wird eine Sicherung angelegt: **„Letzten Import rückgängig
  machen"**. Die automatische Online-Synchronisierung legt diese Sicherung bewusst nicht bei
  jedem Durchlauf neu an — sie bleibt dem bewussten, manuellen Datei-Import vorbehalten.
- **Üblicher Ablauf zwischen zwei Geräten ohne Synchronisierung:** auf Gerät A exportieren,
  per Teilen rüberschicken, auf Gerät B importieren und zusammenführen — danach in die
  Gegenrichtung.
- **Online-Synchronisierung (optional, Profil-Tab):** mit dem gemeinsamen Kochbuch-
  Zugangswort gleicht die App automatisch zwischen euren Geräten ab, statt Dateien hin- und
  herzuschicken — technisch derselbe Merge wie beim manuellen Import, nur automatisch über
  Supabase transportiert. Ausgeschaltet standardmäßig; wer sie nie aktiviert, für den ändert
  sich nichts. **Achtung beim ersten Aktivieren auf zwei bereits eigenständig eingerichteten
  Geräten:** da jedes Gerät seine zwei Profile mit eigenen, zufälligen IDs anlegt, erkennt der
  Abgleich sie nicht automatisch als "dasselbe" Profil — nach dem ersten Sync stehen deshalb
  gegebenenfalls vier Profil-Reiter da. Ab dem dritten Profil erscheint neben jedem
  nicht-aktiven Profil ein ✕ zum Aufräumen — und das hält jetzt: gelöschte Profile haben
  einen Grabstein wie jede andere Liste und kommen beim nächsten Abgleich nicht zurück.
- **Wann abgeglichen wird:** beim Start, beim Zurückkehren aus dem Hintergrund, nach eigenen
  Änderungen (4 s verzögert) und alle 60 Sekunden, solange die App im Vordergrund sichtbar ist.
  Im Hintergrund läuft nichts. Bringt ein Abgleich wirklich etwas Neues mit, zeichnet sich der
  sichtbare Reiter selbst neu — vorher sah man fremde Einträge erst, wenn man ohnehin etwas
  antippte. Ausgesetzt wird das nur, solange der Fokus in einem Eingabefeld steht oder der
  Rezept-Editor offen ist: ein Neuaufbau mitten in der Eingabe würde sie verwerfen.
- **Neuer Speicher (Profil-Tab, standardmäßig aus).** Der bisherige Weg legt den kompletten
  Zustand als *ein* JSON ab und gleicht ihn auch als Ganzes ab — die Zusammenführung muss
  deshalb im Client nachgebaut werden, und genau dort steckten die Datenverluste. Der neue
  Weg legt jede Mahlzeit, jedes Rezept und jeden Listeneintrag einzeln in IndexedDB ab und
  gleicht sie einzeln ab; die Zusammenführung macht die Datenbank. Was auf dem Server
  gelöscht wurde, kommt als Zeile mit gesetztem `geloescht_am` — die `tombstones` im Client
  entfallen damit ersatzlos. Ein Trigger verwirft Schreibvorgänge, die älter sind als der
  gespeicherte Stand: ein Gerät, das eine Woche offline war, kann keine neuere Änderung mehr
  überbügeln.

  Der Schalter wirkt in beide Richtungen und nimmt den aktuellen Stand jeweils mit. **Er
  gehört auf alle Geräte eines Haushalts:** solange eines noch den alten Weg benutzt, sehen
  die beiden voneinander nichts Neues mehr — verloren geht dabei nichts, jedes Gerät behält
  seinen vollständigen Stand, und sobald beide umgestellt sind, treffen sie sich wieder.

  Nicht abgeglichen werden Verlauf, Produkt-Cache, „zuletzt gescannt" und das aktive Profil.
  Die bleiben absichtlich auf dem Gerät.

  **Rezepte wandern samt Zutatenliste.** Die Zutaten stehen serverseitig in
  `kochbuch_zutaten` — einer Tabelle ohne `haushalt_id` und ohne `updated_at`, die am
  Abgleich über den Zeiger deshalb nicht selbst teilnehmen kann. Sie sind aber auch keine
  eigene Datenart, sondern ein Teil des Rezepts: die App führt sie als geordnete Liste, und
  beide Editoren ersetzen sie immer als Ganzes. Sie wandern deshalb als `kinder` des Rezepts
  mit — wer den Rezeptkopf gewinnt, gewinnt seine Zutaten. Die `id` einer Zutat wird dabei
  zur `id` der Zeile, damit dieselbe Zutat auf allen Geräten dieselbe id behält.

  Damit läuft der Weg **Kochbuch → Keto-App** zum ersten Mal: eine dort geänderte oder
  gelöschte Zutat kommt in der Keto-App an. Auf dem bisherigen Weg ging das nur in eine
  Richtung. Solange auf einem Gerät der Zeilenmodus läuft, lässt der automatische
  Rezept-Import des Kochbuchs (`keto-sync-import.js`) die Finger davon — sonst schrieben
  zwei Stellen dieselben Zeilen.

  Ein Rezept, das **im Kochbuch** entstanden ist, hat keine `keto_id` und bleibt vorerst
  draußen, statt als Bruchstück ohne id in der App zu landen.

- Ein **Gemini-API-Schlüssel** (falls hinterlegt) liegt unter einem eigenen Speicherschlüssel
  und wird weder exportiert noch geteilt noch synchronisiert.
- Ein **Open-Food-Facts-Konto** (falls hinterlegt) liegt ebenso unter einem eigenen
  Speicherschlüssel und wird weder exportiert noch geteilt noch synchronisiert.
- Nach außen gehen nur:
  - Anfragen an Open Food Facts beim Suchen und Scannen.
  - Bilder und Texte an die Gemini-API — nur mit hinterlegtem Schlüssel und nur, wenn du den
    KI-Knopf drückst.
  - Anfragen an das Supabase-Projekt des Kochbuchs — nur bei aktivierter Synchronisierung.
    Auf dem bisherigen Weg landet dort der komplette App-Zustand als ein JSON-Datensatz, auf
    dem neuen die einzelnen Zeilen.
  - **Ein Produkt an Open Food Facts** — nur mit hinterlegtem Konto und nur, wenn du bei
    diesem einen Produkt auf „beitragen" tippst. Was dabei gesendet wird, steht vorher auf
    dem Bildschirm. Ein Beitrag ist öffentlich, dauerhaft und trägt deinen Kontonamen.

---

## Technik

Reines HTML, CSS und ES-Module. **Kein Build-Schritt, keine npm-Abhängigkeiten** — was im
Repository liegt, ist genau das, was ausgeliefert wird. Alle Fremdbibliotheken sind unter
`vendor/` eingecheckt, damit die App vollständig offline funktioniert.

### Ikonen statt Emoji

Jedes Bedien-Ikon der App war ein Emoji. Zwei Nebenwirkungen wogen schwerer als das
Aussehen: ein Emoji nimmt keine Farbe an (der aktive Reiter der Tableiste war grün, sein
Bildchen blieb bunt), und es gibt sie nicht auf jedem Gerät — fehlt eines, steht dort ein
leeres Rechteck.

`js/ikonen.js` hält sie jetzt als Strichzeichnungen auf einem 24er-Raster mit
`stroke="currentColor"`: sie erben die Farbe des Zustands, in dem sie stehen, und sitzen in
Hell wie Dunkel richtig. Die Tableiste in `index.html` trägt nur leere Plätze mit
`data-ikon`, gezeichnet wird beim Start aus derselben Quelle.

Geblieben sind die Avocado in der Kopfzeile (sie bedient nichts, sie ist das Zeichen der
App) und einfarbige Schriftzeichen wie ✓, ✕ und ★ — die sind schon Text.

Nebenbei aufgefallen: `MEAL_LABELS` trug ein Emoji vor jedem Mahlzeitennamen, das an
**jeder** Anzeigestelle wieder abgeschnitten wurde, und dieselben vier Wörter lagen ein
zweites Mal in `mealShort()`. Beides ist jetzt eine Liste.

### Wasser wird nicht mehr erfasst

Der Trinkzähler auf der Startseite und das Trinkziel im Profil sind entfernt — er wurde nicht
gepflegt, und eine Zeile, die immer auf null steht, ist schlechter als keine.

**Die gespeicherten Wassereinträge bleiben.** `state.water`, die Grabsteine, die Datenart
`wasser` in der zeilenweisen Ablage und die Tabelle auf dem Server sind unangetastet: sie
werden weiterhin abgeglichen, nur schreibt die App nichts mehr hinein und zeigt nichts mehr
an. Damit kostet die Entscheidung keine Daten und lässt sich zurücknehmen, ohne dass etwas
fehlt. Wer sie endgültig loswerden will, braucht dafür einen eigenen Schritt samt Migration.

### Zahlen: Komma tippen, Punkt lesen

Eingetippt werden darf beides (siehe unten). **Angezeigt** wird jede Zahl der App mit Punkt —
die Zielringe, die Mengen, das Gewicht. Zwei Trennzeichen nebeneinander auf einem Bildschirm
sehen wie ein Fehler aus, und im großen Ergebniswert der Auswertung riss die Sperrschrift das
Komma sichtbar aus der Zahl heraus („88, 1").

### Zahlenfelder nehmen Komma und Punkt

Alle Mengen-, Nährwert- und Körperdatenfelder stehen als `type="text"` mit
`inputmode="decimal"` im Markup, nicht als `type="number"`. Grund: bei `type="number"` ist
der `value` laut Norm eine Zahl mit **Punkt** — tippt jemand ein Komma, liefert der Browser
eine leere Zeichenkette zurück (gemessen in Chromium: aus „78,5" wird `""`). Auf einer
deutschen Tastatur liegt die Kommataste unter dem Daumen, und das Ergebnis war eine
Meldung „bitte eine Zahl eingeben", ohne dass irgendwo stand, woran es lag.

Ein Zuhörer in `js/ui.js` (`kommaAlsPunkt`, einmal in `app.js` angemeldet) macht aus einem
getippten Komma sofort einen Punkt — mit gleicher Zeichenlänge, damit die Schreibmarke
bleibt, wo sie war. Dadurch liest jede bestehende Auswertung weiterhin genau das, was sie
immer gelesen hat; es musste keine einzige Lesestelle angefasst werden. Der sichtbare Preis:
wer ein Komma tippt, sieht einen Punkt erscheinen. Barcodefelder (`inputmode="numeric"`)
bleiben außen vor — dort ist ein Trennzeichen kein Dezimalpunkt, sondern ein Tippfehler.

### Teilen-Ziel (TikTok → Rezept)

`manifest.webmanifest` meldet die App als `share_target` an (GET mit `title`, `text`, `url`).
Android öffnet dann `index.html?text=…&url=…`; `js/app.js` erkennt das beim Start
(`js/tiktok.js`, `geteiltesAus`), säubert die Adresse und startet `js/tiktok-import.js`.
Der Browser darf tiktok.com nicht abrufen (CORS), und TikToks oEmbed liefert seit 2026
keine Beschreibung mehr — nur noch das Einbett-HTML. Deshalb holt die Supabase Edge
Function `supabase/functions/tiktok-rezept/index.ts` die Videoseite mit Browser-Kennung
und liest die Beschreibung aus dem eingebetteten JSON (`__UNIVERSAL_DATA_FOR_REHYDRATION__`).
Sie nimmt nur `https://…tiktok.com`-Links an (jede Unterdomäne: die Android-App teilt je nach
Fassung über `www.`, `vm.`, `vt.` oder `pro.tiktok.com/t/…`, Kurzlinks leiten auf die
Videoseite weiter), verlangt die Supabase-Sitzung (`verify_jwt`)
und gibt nur Text zurück. Der Service Worker legt Seitenaufrufe mit Parametern unter dem
nackten Pfad ab, damit ein geteilter Link offline nicht am Cache vorbeiläuft.

Bricht TikTok den Weg (Umbau der Seite, Captcha für Rechenzentrums-Adressen), antwortet
die Funktion mit `{ fehler }`, und die App bietet an, den Text von Hand einzufügen —
Screenshot der Beschreibung plus Bild-Import geht immer.

### Aktualisierung und Offline-Betrieb

Der Service Worker holt HTML, CSS und JS **network-first** (mit `cache: "no-cache"`, damit
per ETag nur nachgefragt statt neu geladen wird) und fällt nach 3 Sekunden oder bei einem
Fehler auf den Cache zurück. Damit zeigt schon der erste Reload den neuen Stand. Schriften,
Symbole und `vendor/` bleiben cache-first — sie sind groß und ändern sich praktisch nie.
Übernimmt ein neuer Service Worker, lädt die App sich einmalig selbst neu, aber nie während
einer Eingabe. Welcher Stand läuft, steht unten im Profil-Tab.

Bei jeder Änderung an ausgelieferten Dateien wird `CACHE_NAME` in `sw.js` hochgezählt — das
Kochbuch hat mit `kochbuch/sw.js` einen eigenen, unabhängig zu pflegenden Service Worker.

### Projektstruktur

```
index.html              App-Gerüst: Kopfzeile, Ansicht, Fußleiste
sw.js                   Service Worker (Caching-Strategie, Cache-Version)
manifest.webmanifest    PWA-Manifest inkl. Homescreen-Kurzbefehle
css/app.css             sämtliche Styles, Farb-Tokens für hell/dunkel

js/
  app.js                Einstieg, Tab-Navigation, Eintragen-Sheet, SW-Registrierung
  store.js              Zustand im Speicher, Speicherweg, Export/Import, Zusammenführen
  profiles.js           Zielwertberechnung (Mifflin-St Jeor / Katch-McArdle)
  keto.js               Netto-KH, Ampel, Zutatenwarnungen, Plausibilität
  off.js                Open Food Facts: Suche, Normalisierung, Cache, eigene Produkte
  off-beitrag.js        eigene Produkte an Open Food Facts zurückgeben (optional)
  foods-db.js           eingebaute Nährwerttabelle mit Fuzzy-Suche (offline)
  consumption.js        Mahlzeiten eintragen/bearbeiten, Mengen-Dialoge
  recipes.js            Rezeptrechnung, Zutatenerkennung, Texterkennung
  ingredient-parser.js  deutscher Zutaten-Text-Parser (auch vom Kochbuch genutzt)
  lists.js              Listen-Tab und Auswertungsseite
  ikonen.js             die Bedien-Ikonen als Inline-SVG (eine Quelle für alle Ansichten)
  gewicht.js            Gewichtsverlauf: Trend, erwartete Rate, Formulierungen (ohne DOM)
  gewicht-eingabe.js    Dialog: Gewicht eintragen, nachtragen, ändern, löschen
  analysis.js           Textbericht für die KI-Analyse
  planer.js             Essensplan: Katalog aus Rezepten/Verlauf, Motor, Übernahme, Einkauf
  ai.js                 optionale Gemini-Anbindung (Zutatenerkennung, Plan verfeinern)
  sync.js               optionale Online-Synchronisierung über Supabase (Profil-Tab)
  modus.js              Schalter zwischen altem und neuem Speicherweg (Standard: alt)
  ablage.js             der neue Speicherweg aus Sicht von store.js (Vergleich → Zeilen)
  db.js                 IndexedDB: eine Zeile je Mahlzeit/Rezept/Eintrag, Outbox, Zeiger
  entities.js           Zustand ⇄ flache Listen je Datenart
  rows.js               Übersetzung App-Schreibweise ⇄ Server-Spalten
  umzug.js              einmaliger Umzug vom JSON-Klumpen in die Zeilen
  supabase.js           Sitzung, Anmeldung, Anfragen (von sync.js und sync2.js geteilt)
  sync2.js              zeilenweiser Abgleich: Upsert je Zeile, Pull je Datenart
  scanner.js            Kamera und Barcode-Erkennung
  product-editor.js     gemeinsames Formular „Produkt anlegen / Werte korrigieren"
  ui.js                 geteilte Helfer: Dialoge, Snackbar, Tastaturabstand, Theme
  views/                start.js, scan.js, recipes.js, profile.js, onboarding.js, planer.js

vendor/                 eingecheckte Fremdbibliotheken (siehe unten)
icons/                  PWA-Icons
scripts/gen_icons.py    erzeugt die Icons ohne externe Abhängigkeiten

kochbuch/               eigenständige PWA mit Supabase-Backend — siehe Abschnitt "Kochbuch" oben
  js/titelbild.js       erzeugte Titelkachel für Rezepte ohne Foto
  js/keto-bridge.js     Übersetzung Keto-Rezept -> Kochbuch (nutzt js/rows.js mit)
```

### Lokal starten

Ein einfacher statischer Server genügt; `file://` funktioniert wegen der ES-Module nicht.

```bash
python -m http.server 8000
```

Danach [http://localhost:8000](http://localhost:8000) öffnen. Kamera und Service Worker
brauchen einen sicheren Kontext — `localhost` gilt als sicher, im Netzwerk ist HTTPS nötig.

Beim Testen hält der Browser Module hartnäckig im Cache. Am zuverlässigsten ist ein
Portwechsel zwischen zwei Testläufen, sonst „Anwendungsdaten löschen" in den Entwicklertools.

### Deployment

GitHub Pages liefert den `main`-Branch direkt aus, ein Push genügt. Es gibt keinen
Build-Schritt und keine Workflow-Datei.

---

## Eingecheckte Fremdbibliotheken

| Verzeichnis | Zweck | Lizenz |
|---|---|---|
| `vendor/zxing/` | Barcode-Erkennung, wenn der Browser keine `BarcodeDetector`-API hat | MIT (`@zxing/library`) |
| `vendor/tesseract/` | Texterkennung für den Rezept-Import aus Fotos, inkl. deutscher Sprachdaten | Apache-2.0 (Tesseract.js, tessdata) |
| `vendor/dom-to-image-more/` | rendert die Startseite als Bild (v3.10.2) | MIT |
| `vendor/manrope/` | Schriftart Manrope (variabel) | SIL Open Font License 1.1 |

Produktdaten stammen von [Open Food Facts](https://world.openfoodfacts.org/) und stehen
unter der Open Database License (ODbL). Die eingebaute Nährwerttabelle in `foods-db.js`
sind Richtwerte auf Basis gängiger Nährwerttabellen.

---

## Hinweis

Die berechneten Werte sind Richtwerte auf Basis gängiger Formeln und **keine medizinische
Beratung**. Bei gesundheitlichen Fragen bitte ärztlichen Rat einholen.

## Lizenz

Für dieses Projekt ist keine Lizenz hinterlegt; es gilt das gesetzliche Urheberrecht.
Die Dateien unter `vendor/` stehen unter ihren jeweils eigenen, oben genannten Lizenzen.

---

## Sema

Unter [`sema/`](sema/) liegt eine dritte, eigenständige PWA: ein KH-Rechner für ein Kind mit
Typ-1-Diabetes, umgesetzt nach dem Entwurf „Sema App“ aus Claude Design.
**→ [will-tech-cmd.github.io/keto-dashboard/sema](https://will-tech-cmd.github.io/keto-dashboard/sema/)**

- Startseite mit **Foto** (KI zerlegt den Teller in Bestandteile, optional mit gewogenem
  Gesamtgewicht), **Scannen** (Open Food Facts, Portion als Stückzahl) und **Eingeben**
  („Birne 50 g“: Favoriten → Barcode-Datenbank → KI-Schätzung, jeweils gekennzeichnet)
- Favoriten mit KH je 100 g oder je Portion; ein Tipp auf + trägt eine Portion ein
- Tagesansicht mit „Vom Vortag übernehmen“; nach sieben Tagen wird automatisch gelöscht
- Einheit fest **Gramm KH**, angezeigt in ganzen Gramm (Summen aus ungerundeten Werten).
  **Keine Insulinberechnung** — das macht die Pumpe.
- KI-Anbieter wählbar (Gemini oder OpenAI) mit eigenem API-Key, der nur auf dem Gerät liegt
- Export/Import als JSON (Favoriten, geprüfte Listenwerte, Behälter, Profil, Anbieter —
  ohne API-Key), z. B. Eltern → Kita
- **Lebensmittel-Liste** mit Startwerten (`sema/js/grunddaten.js`): allgemeine Richtwerte,
  alle als *ungeprüft* markiert, bis die Eltern sie bestätigen oder ersetzen; Markenprodukte
  als Platzhalter ohne Wert. Roh/gekocht steht immer im Namen. App-Updates ergänzen nur
  fehlende Einträge, eigene Änderungen werden nie überschrieben
- **Eigene Gerichte**: Zutaten + Endgewicht des fertigen Gerichts → KH je 100 g, als Favorit
- **Teilverzehr**: ¼/½/¾/nichts oder Rest wiegen, je Eintrag oder Mahlzeit; die Differenz zur
  Eingabe wird angezeigt
- **Behälter (Tara)** einmal anlegen, beim Wiegen mit einem Tipp abziehen
- **Teilen** einer Mahlzeit oder des Tages als Text mit Uhrzeit (Web Share, sonst Zwischenablage)
- **Plausibilität**: Warnung bei > 100 g KH je 100 g, über 1 kg Portion, KI-Abweichung > 20 %
  von bekannten Werten (mit „Wert übernehmen“) und optional ab einer KH-Grenze je Mahlzeit
- Alle Daten nur lokal in IndexedDB; kein Konto, kein Abgleich
