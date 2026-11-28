// abteilung.js — Einkaufsliste nach Abteilungen im Laden gruppieren.
//
// Gemini ordnet die Artikel einer festen Liste von Abteilungen zu (ai.js, sortiereEinkauf).
// Gemerkt wird das nicht am einzelnen Listeneintrag, sondern als Zuordnung
// „Artikelname → Abteilung" auf diesem Gerät. Zwei Gründe:
//
// 1. Kein Abgleichs-Risiko. Hinge die Abteilung am Eintrag, müsste das Sortieren jeden
//    Eintrag mit neuem Zeitstempel versehen. Hakt die Partnerin im Laden gerade „Milch" ab
//    und dieses Handy sortiert, bevor ihr Haken angekommen ist, gewänne beim Zusammenführen
//    die neuere Fassung — ohne Haken. Beim gemeinsamen Einkaufen genau der falsche Moment.
// 2. Es lernt. „Milch" steht jede Woche wieder auf der Liste; ist die Zuordnung einmal
//    bekannt, landet sie sofort in der richtigen Gruppe, ohne erneuten KI-Aufruf.
//
// Preis: die Zuordnung wandert nicht zum anderen Handy. Dort sortiert man selbst (mit
// eigenem Gemini-Schlüssel), sonst bleibt die Liste dort ungruppiert wie bisher.

import { zerlegeEingabe } from "./einkauf.js";

/**
 * Die Abteilungen in der Reihenfolge, in der man sie in einem typischen deutschen
 * Supermarkt abläuft (Obst/Gemüse am Eingang, Kühlregal, Tiefkühl gegen Ende, Getränke
 * und Drogerie zuletzt). Die Reihenfolge ist die Anzeige-Reihenfolge der Gruppen.
 */
export const ABTEILUNGEN = [
  "Obst & Gemüse",
  "Brot & Backwaren",
  "Milch, Joghurt & Eier",
  "Käse",
  "Fleisch & Wurst",
  "Fisch",
  "Tiefkühl",
  "Nudeln, Reis & Konserven",
  "Backen & Gewürze",
  "Öl, Essig & Saucen",
  "Nüsse, Süßes & Snacks",
  "Getränke",
  "Drogerie & Haushalt",
  "Sonstiges",
];

export const UNSORTIERT = "Noch nicht sortiert";

const SPEICHER = "keto-dashboard-abteilungen";

/** Schlüssel für die Zuordnung: Menge abgetrennt („2x Teig" → „teig"), Kleinschreibung,
 *  Leerraum zusammengezogen. So passt „Flammkuchenteig" auch zu einem alten Eintrag
 *  „2x flammkuchenteig" aus der Zeit, bevor Mengen beim Eintippen abgetrennt wurden. */
export function schluessel(text) {
  return zerlegeEingabe(text).text.toLowerCase().replace(/\s+/g, " ");
}

/** Die gemerkte Zuordnung { schluessel: abteilung }. Leer, wenn nichts da oder unlesbar. */
export function ladeKarte() {
  try {
    const k = JSON.parse(localStorage.getItem(SPEICHER));
    if (!k || typeof k !== "object") return {};
    // Ältere Schlüssel trugen noch die Menge („2x flammkuchenteig"). Beim Lesen auf die
    // heutige Form bringen, statt sie still verwaisen zu lassen.
    return Object.fromEntries(Object.entries(k).map(([s, a]) => [schluessel(s), a]));
  } catch {
    return {};
  }
}

function speichereKarte(karte) {
  try { localStorage.setItem(SPEICHER, JSON.stringify(karte)); } catch { /* voll — dann eben ungemerkt */ }
}

/**
 * Antwort des Modells → Zuordnung. Die Artikel gehen nummeriert raus und kommen als
 * { nr, abteilung } zurück: so passt die Antwort auch dann zum Artikel, wenn das Modell
 * den Namen anders schreibt. Unbekannte Abteilung → „Sonstiges", fehlende Nummer → bleibt
 * unsortiert (lieber sichtbar offen als falsch einsortiert).
 */
export function zuordnungAusAntwort(namen, antwort) {
  const ergebnis = {};
  for (const eintrag of antwort?.items || []) {
    const i = Number(eintrag?.nr) - 1;
    if (!Number.isInteger(i) || i < 0 || i >= namen.length) continue;
    const abt = ABTEILUNGEN.includes(eintrag.abteilung) ? eintrag.abteilung : "Sonstiges";
    ergebnis[schluessel(namen[i])] = abt;
  }
  return ergebnis;
}

/** Neue Zuordnungen in die gemerkte Karte übernehmen und speichern. Liefert die Karte. */
export function lerne(neu) {
  const karte = { ...ladeKarte(), ...neu };
  speichereKarte(karte);
  return karte;
}

/** Eine einzelne Zuordnung von Hand ändern (Umsortieren eines Artikels). */
export function setzeAbteilung(text, abteilung) {
  if (!ABTEILUNGEN.includes(abteilung)) return ladeKarte();
  return lerne({ [schluessel(text)]: abteilung });
}

/**
 * Offene Artikel in Gruppen: zuerst „Noch nicht sortiert" (die neuen fallen so auf),
 * danach die Abteilungen in Ladenreihenfolge. Leere Gruppen fallen weg, innerhalb einer
 * Gruppe bleibt die Reihenfolge der Liste.
 */
export function gruppiere(items, karte) {
  const gruppen = new Map([[UNSORTIERT, []], ...ABTEILUNGEN.map(a => [a, []])]);
  for (const item of items) {
    const abt = karte[schluessel(item.text)];
    gruppen.get(ABTEILUNGEN.includes(abt) ? abt : UNSORTIERT).push(item);
  }
  return [...gruppen].filter(([, liste]) => liste.length).map(([abteilung, liste]) => ({ abteilung, items: liste }));
}

/** Gibt es überhaupt schon eine Zuordnung für einen dieser Artikel? Sonst bleibt die Liste flach. */
export function istSortiert(items, karte) {
  return items.some(i => ABTEILUNGEN.includes(karte[schluessel(i.text)]));
}
