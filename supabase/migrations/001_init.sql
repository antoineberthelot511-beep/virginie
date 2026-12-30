-- Site Virginie Porte : base de données
-- À coller dans Supabase > SQL Editor > Run. Relançable sans risque.
-- RÈGLE : aucune donnée de patient ici. Uniquement le contenu public du site.

-- 1. Administrateurs ---------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- Aucune policy : la table est illisible depuis le site, seule is_admin() la consulte.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

-- 2. Infos du cabinet (une seule ligne) --------------------------------------
create table if not exists public.cabinet (
  id smallint primary key default 1 check (id = 1),
  honoraires text not null default '60 €',
  duree_seance text,
  horaires text,
  moyens_paiement text not null default 'Chèques, espèces ou virement bancaire',
  annonce text,
  photo_portrait_url text,
  photo_cabinet_url text,
  updated_at timestamptz not null default now()
);
insert into public.cabinet (id) values (1) on conflict (id) do nothing;

-- 3. FAQ ---------------------------------------------------------------------
create table if not exists public.faq (
  id uuid primary key default gen_random_uuid(),
  question text not null check (char_length(question) between 3 and 200),
  reponse text not null check (char_length(reponse) between 3 and 2000),
  ordre int not null default 0,
  publie boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.faq (question, reponse, ordre)
select * from (values
  ('Comment prendre un premier rendez-vous ?', 'Par téléphone uniquement. Il n''y a pas de plateforme de réservation : ce premier échange se fait directement avec moi.', 1),
  ('Les séances sont-elles remboursées ?', 'Je ne suis pas conventionnée et je ne participe pas au dispositif Mon soutien psy. Certaines mutuelles prennent en charge une partie des séances de psychologue : renseignez-vous auprès de la vôtre.', 2),
  ('Quels moyens de paiement acceptez-vous ?', 'Les chèques, les espèces et le virement bancaire. Je ne prends pas la carte bancaire.', 3),
  ('Recevez-vous les adolescents ?', 'Oui, selon les situations. Appelez-moi pour que nous en parlions. Pour un mineur, l''accord des représentants légaux est recherché.', 4),
  ('Peut-on consulter à distance ?', 'Oui, les consultations en visio sont possibles.', 5),
  ('Ce que je dis reste-t-il confidentiel ?', 'Oui. Je suis tenue au secret professionnel, dans les limites prévues par la loi.', 6)
) as v(question, reponse, ordre)
where not exists (select 1 from public.faq);

-- 4. Sécurité (RLS) ----------------------------------------------------------
alter table public.cabinet enable row level security;
alter table public.faq enable row level security;

drop policy if exists "cabinet lecture publique" on public.cabinet;
create policy "cabinet lecture publique" on public.cabinet for select using (true);
drop policy if exists "cabinet modif admin" on public.cabinet;
create policy "cabinet modif admin" on public.cabinet for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "faq lecture publique" on public.faq;
create policy "faq lecture publique" on public.faq for select using (publie or public.is_admin());
drop policy if exists "faq ajout admin" on public.faq;
create policy "faq ajout admin" on public.faq for insert to authenticated with check (public.is_admin());
drop policy if exists "faq modif admin" on public.faq;
create policy "faq modif admin" on public.faq for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists "faq suppression admin" on public.faq;
create policy "faq suppression admin" on public.faq for delete to authenticated using (public.is_admin());

grant select on public.cabinet, public.faq to anon, authenticated;
grant update on public.cabinet to authenticated;
grant insert, update, delete on public.faq to authenticated;

-- 5. Photos ------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

drop policy if exists "photos lecture admin" on storage.objects;
create policy "photos lecture admin" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and public.is_admin());
drop policy if exists "photos ajout admin" on storage.objects;
create policy "photos ajout admin" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and public.is_admin());
drop policy if exists "photos suppression admin" on storage.objects;
create policy "photos suppression admin" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and public.is_admin());
