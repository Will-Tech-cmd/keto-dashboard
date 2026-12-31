-- Rücknahme zu 20261231160000_wochenplan.sql — verwirft alle geplanten Wochen.
-- Einkaufsliste und Rezepte bleiben unberührt; die App zeigt den Plan danach als nicht eingerichtet.
drop table if exists public.wochenplan;
