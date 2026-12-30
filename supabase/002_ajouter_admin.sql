-- 1. Supabase > Authentication > Users > Add user (cocher Auto Confirm)
-- 2. Remplacer l'e-mail ci-dessous, puis Run
insert into public.admins (user_id)
select id from auth.users where email = 'REMPLACER@exemple.fr'
on conflict (user_id) do nothing
returning user_id; -- aucune ligne renvoyée = e-mail introuvable, ou déjà admin
