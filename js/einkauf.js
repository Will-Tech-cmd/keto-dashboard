// einkauf.js — Einkaufsposten mit Menge: aus Rezeptzutaten erzeugen, mit der Liste
// zusammenführen, als Text zeigen. Reine Rechnung ohne Store, damit test/einkauf.test.mjs
// sie ohne Browser prüfen kann.
//
// Eine Einkaufszeile war bisher nur Text. Für „Rezept auf die Einkaufsliste" reicht das
// nicht: wer zweimal kocht, braucht 600 g statt 300 g, und wer dieselbe Zutat aus zwei
// Rezepten übernimmt, will EINE Zeile mit der Summe — nicht zwei Zeilen „Rinderhack".
// Die Menge steht deshalb als Zahl + Einheit neben dem Text; Handeinträge bleiben
// ohne Menge, wie bisher.

/** Einheiten, die eine Einkaufszeile kennt. Mehr nicht: "EL" oder "Packung" ließen sich
 *  nicht addieren. Milliliter kamen dazu, als Mengen beim Eintippen abgetrennt wurden —
 *  „1 l Milch" in Gramm umzurechnen wäre bei Öl oder Sahne falsch. */
export const EINHEITEN = ["g", "ml", "Stk"];

function rund(n) {
  return Math.round(n * 10) / 10;
}

/**
 * Die Posten, die ein Rezept für `faktor`-maliges Kochen auf die Liste setzt.
 * Eine Zutat mit Stückzahl ergibt Stück (2 Eier → 4 Stk bei 2×), sonst Gramm.
 * Zutaten ohne Menge kommen als reiner Text — der Mensch weiß, was „Salz" heißt.
 */
export function zutatenFuerEinkauf(recipe, faktor = 1) {
  const f = faktor > 0 ? faktor : 1;
  return (recipe?.ingredients || [])
    .filter(z => z && z.name && z.name.trim())
    .map(z => {
      const text = z.name.trim();
      if (z.stueck > 0) return { text, menge: rund(z.stueck * f), einheit: "Stk" };
      if (z.grams > 0) return { text, menge: rund(z.grams * f), einheit: "g" };
      return { text, menge: null, einheit: null };
    });
}

/** „600 g", „1,2 kg", „4 Stk" — oder "" ohne Menge. Komma wie überall in der Anzeige
 *  von Mengen auf der Einkaufsliste: die liest man, man rechnet nicht damit. */
export function mengeText(menge, einheit) {
  if (!(menge > 0) || !einheit) return "";
  if ((einheit === "g" || einheit === "ml") && menge >= 1000) {
    return `${(menge / 1000).toLocaleString("de-DE", { maximumFractionDigits: 2 })} ${einheit === "g" ? "kg" : "l"}`;
  }
  return `${menge.toLocaleString("de-DE", { maximumFractionDigits: 1 })} ${einheit}`;
}

const normal = (s) => String(s || "").trim().toLowerCase();

/**
 * Sucht in `liste` die offene Zeile, zu der `posten` dazugehört, und sagt, was zu tun ist:
 *   { aktion: "neu" }                                 — nichts Passendes offen → neue Zeile
 *   { aktion: "ergaenzt", item, text, menge, einheit } — gleiche Sache, Mengen addierbar
 *   { aktion: "vorhanden", item }                     — gleiche Sache, ohne Menge auf beiden Seiten
 *
 * Verglichen wird der Name OHNE Menge: ein älterer Eintrag „2x flammkuchenteig" (aus der Zeit,
 * bevor Mengen abgetrennt wurden) ist dieselbe Sache wie „Flammkuchenteig". Beim Ergänzen
 * liefert die Antwort den bereinigten Namen mit, damit die Zeile danach „flammkuchenteig ·
 * 3 Stk" heißt statt „2x flammkuchenteig · 1 Stk".
 *
 * Erledigte Zeilen zählen nicht: wer „Eier" abgehakt hat, braucht beim nächsten Rezept
 * wieder eine offene Zeile. Unterschiedliche Einheiten (200 g vs. 2 Stk) lassen sich nicht
 * addieren — dann lieber eine zweite Zeile als eine falsche Summe.
 */
export function fuegeZusammen(liste, posten) {
  const name = normal(posten.text);
  // Jede offene Zeile mit ihrer wirksamen Menge: die gespeicherte, sonst die im Namen.
  const offen = (liste || [])
    .filter(i => !i.checked)
    .map(item => ({ item, eff: item.menge > 0 ? { text: item.text, menge: item.menge, einheit: item.einheit } : zerlegeEingabe(item.text) }))
    .filter(x => normal(x.eff.text) === name);
  if (offen.length === 0) return { aktion: "neu" };

  if (posten.menge > 0 && posten.einheit) {
    const gleich = offen.find(x => x.eff.einheit === posten.einheit && x.eff.menge > 0);
    if (gleich) return { aktion: "ergaenzt", item: gleich.item, text: gleich.eff.text, menge: rund(gleich.eff.menge + posten.menge), einheit: posten.einheit };
    const leer = offen.find(x => !(x.eff.menge > 0));
    if (leer) return { aktion: "ergaenzt", item: leer.item, text: leer.eff.text, menge: posten.menge, einheit: posten.einheit };
    return { aktion: "neu" };
  }
  return { aktion: "vorhanden", item: offen[0].item };
}

// ---------------------------------------------------------------------------
// Menge beim Eintippen abtrennen: „2x Flammkuchenteig" → Flammkuchenteig · 2 Stk.
//
// Anlass: die Abteilungs-Zuordnung (abteilung.js) merkt sich den Namen. Stand die Menge im
// Namen, galt „Flammkuchenteig" für „2x flammkuchenteig", aber nicht für das nächste
// „Flammkuchenteig" — und zwei Einträge derselben Sache ließen sich nicht addieren.
// ---------------------------------------------------------------------------

// Einheit → [Zieleinheit, Faktor]. Verpackungswörter zählen als Stück und fallen weg: für den
// Einkauf zählt „2", ob Becher oder Packung steht ohnehin auf dem Regal.
const EINGABE_EINHEITEN = {
  g: ["g", 1], gr: ["g", 1], gramm: ["g", 1], kg: ["g", 1000],
  ml: ["ml", 1], cl: ["ml", 10], l: ["ml", 1000], liter: ["ml", 1000],
  x: ["Stk", 1], "×": ["Stk", 1], stk: ["Stk", 1], "stück": ["Stk", 1], stueck: ["Stk", 1], st: ["Stk", 1],
  pck: ["Stk", 1], pkg: ["Stk", 1], packung: ["Stk", 1], packungen: ["Stk", 1], pack: ["Stk", 1],
  dose: ["Stk", 1], dosen: ["Stk", 1], glas: ["Stk", 1], "gläser": ["Stk", 1],
  becher: ["Stk", 1], flasche: ["Stk", 1], flaschen: ["Stk", 1], bund: ["Stk", 1], netz: ["Stk", 1],
  beutel: ["Stk", 1], tüte: ["Stk", 1], tüten: ["Stk", 1], kopf: ["Stk", 1], "köpfe": ["Stk", 1],
};
const EINHEIT_MUSTER = Object.keys(EINGABE_EINHEITEN).sort((a, b) => b.length - a.length)
  .map(e => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
const ZAHL = String.raw`(\d+(?:[.,]\d+)?)(?:\s*[-–]\s*(\d+(?:[.,]\d+)?))?`;
// Vorn: „2x Teig", „2 x Teig", „500 g Quark", „500g Quark", „3 Eier", „2 Becher Sahne".
const VORN = new RegExp(String.raw`^${ZAHL}\s*(?:(${EINHEIT_MUSTER})\.?(?=\s|$))?\s+(.+)$`, "iu");
// Hinten: „Teig 2x", „Teig x2", „Hack 500g", „Milch 1 l", „Eier (6 Stk)". Hinten nur MIT
// Einheit oder x — eine nackte Zahl am Ende gehört oft zum Namen („Cola Zero 1", „Haribo 200").
// Vor der Menge muss ein Leerzeichen oder eine Klammer stehen — sonst läse sich das „x" am
// Ende von „Kleenex 2" als Stückangabe.
const HINTEN = new RegExp(String.raw`^(.+?)(?:\s+|\s*\()\s*(?:x\s*${ZAHL}|${ZAHL}\s*(${EINHEIT_MUSTER})\.?)\s*\)?$`, "iu");

function zahlAus(roh, bis) {
  const a = parseFloat(String(roh).replace(",", "."));
  const b = bis != null ? parseFloat(String(bis).replace(",", ".")) : null;
  // Bei „2-3 Zwiebeln" lieber die größere Zahl: beim Einkaufen ist zu wenig das Problem.
  const n = b != null && b > a ? b : a;
  return n > 0 && n < 100000 ? n : null;
}

/**
 * Getippten Artikel in Name + Menge zerlegen. Ohne erkennbare Menge kommt der Text
 * unverändert zurück (menge/einheit null). Eine Zahl ohne Einheit vorn zählt als Stück
 * („3 Eier"); „10er Eier" bleibt ganz, weil „er" keine Einheit ist.
 */
export function zerlegeEingabe(eingabe) {
  const text = String(eingabe || "").trim().replace(/\s+/g, " ");
  const ohne = { text, menge: null, einheit: null };
  if (!text) return ohne;

  let m = VORN.exec(text);
  if (m) {
    const menge = zahlAus(m[1], m[2]);
    const [einheit, faktor] = m[3] ? EINGABE_EINHEITEN[m[3].toLowerCase()] : ["Stk", 1];
    const name = m[4].trim();
    if (menge && /\p{L}/u.test(name)) return { text: name, menge: rund(menge * faktor), einheit };
  }
  m = HINTEN.exec(text);
  if (m) {
    const name = m[1].trim().replace(/[,;:]$/, "");
    const istX = m[2] != null;
    const menge = istX ? zahlAus(m[2], m[3]) : zahlAus(m[4], m[5]);
    const [einheit, faktor] = istX ? ["Stk", 1] : EINGABE_EINHEITEN[m[6].toLowerCase()];
    if (menge && /\p{L}/u.test(name)) return { text: name, menge: rund(menge * faktor), einheit };
  }
  return ohne;
}
