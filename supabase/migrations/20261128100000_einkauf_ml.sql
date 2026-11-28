-- Einkaufsliste: Milliliter als dritte Einheit neben Gramm und Stück.
--
-- Mengen werden beim Eintippen jetzt vom Namen abgetrennt („1 l Milch" → Milch · 1 l).
-- Flüssigkeiten in Gramm umzurechnen wäre bei Öl oder Sahne falsch, also eine eigene
-- Einheit. Die App rechnet Liter in Milliliter um und zeigt ab 1000 ml wieder „l".

alter table public.einkauf drop constraint if exists einkauf_einheit_check;
alter table public.einkauf
  add constraint einkauf_einheit_check
  check (einheit is null or einheit in ('g', 'ml', 'Stk'));
