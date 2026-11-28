-- Rücknahme von 20261128100000_einkauf_ml.sql: zurück auf Gramm und Stück.
-- Zeilen mit Millilitern verlieren dabei ihre Menge (der Name bleibt) — sonst schlüge die
-- alte Prüfregel beim Anlegen fehl.

update public.einkauf set menge = null, einheit = null where einheit = 'ml';
alter table public.einkauf drop constraint if exists einkauf_einheit_check;
alter table public.einkauf
  add constraint einkauf_einheit_check
  check (einheit is null or einheit in ('g', 'Stk'));
