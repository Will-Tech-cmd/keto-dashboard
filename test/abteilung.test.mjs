// Einkaufsliste nach Abteilungen im Laden.
//
// Festgehalten wird: die Antwort des Modells passt über die Nummer zum Artikel (nicht über
// den Namen), Unbekanntes landet in „Sonstiges" oder bleibt unsortiert, die Gruppen stehen in
// Ladenreihenfolge mit den neuen Artikeln vorn, und eine Korrektur von Hand überlebt.
import "./setup.mjs";
const {
  ABTEILUNGEN, UNSORTIERT, schluessel, ladeKarte, lerne, setzeAbteilung,
  zuordnungAusAntwort, gruppiere, istSortiert,
} = await import("../js/abteilung.js");

let fails = 0;
const ok = (n, c, e = "") => { if (c) console.log("  PASS " + n); else { console.log("  FAIL " + n + (e ? " -> " + e : "")); fails++; } };

console.log("\n1) Schlüssel");
ok("Groß/Klein und Leerraum egal", schluessel("  Rote  Zwiebel ") === schluessel("rote zwiebel"));
ok("Menge im Namen zählt nicht", schluessel("2x flammkuchenteig") === schluessel("Flammkuchenteig") && schluessel("Hack 500g") === "hack");

console.log("\n2) Antwort des Modells → Zuordnung");
const namen = ["Milch", "Zucchini", "Küchenrolle", "Rinderhack"];
let z = zuordnungAusAntwort(namen, { items: [
  { nr: 1, abteilung: "Milch, Joghurt & Eier" },
  { nr: 2, abteilung: "Obst & Gemüse" },
  { nr: 3, abteilung: "Putzmittel" },          // nicht in der Liste
  { nr: 9, abteilung: "Fisch" },               // gibt es nicht
]});
ok("Nummer 1 → Milch", z["milch"] === "Milch, Joghurt & Eier");
ok("erfundene Abteilung → Sonstiges", z["küchenrolle"] === "Sonstiges");
ok("Nummer außerhalb wird ignoriert", Object.keys(z).length === 3);
ok("fehlende Nummer bleibt unsortiert", !("rinderhack" in z));
ok("kaputte Antwort → leer", Object.keys(zuordnungAusAntwort(namen, null)).length === 0);

console.log("\n3) Gruppieren in Ladenreihenfolge");
const items = [
  { id: "a", text: "Küchenrolle" }, { id: "b", text: "Milch" }, { id: "c", text: "Zucchini" },
  { id: "d", text: "Rinderhack" }, { id: "e", text: "Paprika" },
];
const karte = { "küchenrolle": "Drogerie & Haushalt", "milch": "Milch, Joghurt & Eier", "zucchini": "Obst & Gemüse", "paprika": "Obst & Gemüse" };
const g = gruppiere(items, karte);
ok("unsortiert zuerst", g[0].abteilung === UNSORTIERT && g[0].items[0].id === "d", JSON.stringify(g.map(x => x.abteilung)));
ok("dann Ladenreihenfolge", g.map(x => x.abteilung).slice(1).join("|") === "Obst & Gemüse|Milch, Joghurt & Eier|Drogerie & Haushalt");
ok("Reihenfolge innerhalb der Gruppe bleibt", g[1].items.map(i => i.id).join("") === "ce");
ok("keine leeren Gruppen", g.every(x => x.items.length > 0));
ok("ohne Unsortierte keine Gruppe 'Noch nicht sortiert'", gruppiere(items.filter(i => i.id !== "d"), karte)[0].abteilung === "Obst & Gemüse");
ok("istSortiert erkennt Zuordnung", istSortiert(items, karte) && !istSortiert(items, {}));
ok("unbekannte Abteilung in der Karte zählt als unsortiert", gruppiere([{ id: "x", text: "Tee" }], { "tee": "Teeregal" })[0].abteilung === UNSORTIERT);

console.log("\n4) Merken und korrigieren");
ok("leer am Anfang", Object.keys(ladeKarte()).length === 0);
lerne({ "milch": "Milch, Joghurt & Eier", "tofu": "Sonstiges" });
ok("gelernt", ladeKarte()["tofu"] === "Sonstiges");
setzeAbteilung("Tofu", "Käse");
ok("von Hand umsortiert", ladeKarte()["tofu"] === "Käse");
setzeAbteilung("Tofu", "Gibt es nicht");
ok("unbekannte Abteilung von Hand wird abgelehnt", ladeKarte()["tofu"] === "Käse");
lerne({ "zucchini": "Obst & Gemüse" });
ok("neues Lernen lässt alte Einträge stehen", ladeKarte()["tofu"] === "Käse" && ladeKarte()["milch"]);

console.log("\n4b) Alte Schlüssel mit Menge werden beim Lesen übersetzt");
localStorage.setItem("keto-dashboard-abteilungen", JSON.stringify({ "2x flammkuchenteig": "Brot & Backwaren" }));
ok("'2x flammkuchenteig' gilt für 'Flammkuchenteig'", gruppiere([{ id: "t", text: "Flammkuchenteig" }], ladeKarte())[0].abteilung === "Brot & Backwaren");

console.log("\n5) Feste Liste");
ok("14 Abteilungen, Sonstiges zuletzt", ABTEILUNGEN.length === 14 && ABTEILUNGEN.at(-1) === "Sonstiges");
ok("keine doppelt", new Set(ABTEILUNGEN).size === ABTEILUNGEN.length);

console.log(fails ? `\n${fails} fehlgeschlagen.` : "\nAlles bestanden.");
process.exit(fails ? 1 : 0);
