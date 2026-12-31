-- =============================================================================
-- Wochenplan des Haushalts (App einkauf-app)
--
-- Nicht zu verwechseln mit dem Planer der Keto-App: der legt geplante MAHLZEITEN je Person an
-- (mahlzeit.geplant) und rechnet auf deren Nährwertziel hin. Hier geht es darum, was an einem
-- Tag für alle gekocht wird und was dafür eingekauft werden muss. In `mahlzeit` untergebracht,
-- stünde jedes Gericht als gegessen-in-Aussicht im Tagebuch einer einzelnen Person.
--
-- Die Keto-App liest und schreibt diese Tabelle nicht.
-- =============================================================================

create table if not exists public.wochenplan (
  id            uuid primary key default gen_random_uuid(),
  haushalt_id   uuid not null references public.haushalt(id) on delete cascade,
  datum         date not null,
  rezept_id     uuid references public.kochbuch_rezepte(id) on delete set null,
  -- Eigener Titel statt nur des Verweises: es gibt Einträge ohne Rezept („Reste"), und ein
  -- später gelöschtes Rezept soll im Plan nicht namenlos werden.
  titel         text not null check (char_length(btrim(titel)) between 1 and 200),
  portionen     integer not null default 1 check (portionen between 1 and 50),
  -- Wie viele Portionen schon auf der Einkaufsliste stehen. Kein bloßes Ja/Nein: wird nach dem
  -- Übertragen von 2 auf 4 Portionen erhöht, fehlen genau die Zutaten für 2. Und ohne die
  -- Angabe verdoppelte sich alles, sobald beide Handys „Woche auf die Liste" tippen.
  auf_liste     integer not null default 0 check (auf_liste between 0 and 50),
  geaendert_am  timestamptz not null default now(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  geloescht_am  timestamptz
);

comment on table public.wochenplan is
  'Was der Haushalt an welchem Tag kocht (einkauf-app). Nicht der Nährwert-Planer der Keto-App.';

-- Der Abgleich holt alles, was seit seinem Zeiger neuer ist.
create index if not exists wochenplan_stand_idx on public.wochenplan (haushalt_id, updated_at);
-- Für `on delete set null`: sonst sucht jedes endgültige Löschen eines Rezepts die Tabelle ab.
create index if not exists wochenplan_rezept_idx on public.wochenplan (rezept_id);

drop trigger if exists trg_wochenplan_stand on public.wochenplan;
create trigger trg_wochenplan_stand before insert or update on public.wochenplan
  for each row execute function public.stand_fortschreiben();

alter table public.wochenplan enable row level security;

drop policy if exists wochenplan_haushalt on public.wochenplan;
create policy wochenplan_haushalt on public.wochenplan for all to authenticated
  using (haushalt_id in (select private.meine_haushalte()))
  with check (haushalt_id in (select private.meine_haushalte()));

-- Ausdrücklich statt über die Voreinstellung des Projekts. Kein DELETE: gelöscht wird über
-- geloescht_am, sonst bekäme das andere Handy davon nichts mit.
revoke all on public.wochenplan from anon, authenticated;
grant select, insert, update on public.wochenplan to authenticated;
