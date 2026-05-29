-- create table courses (
--   id uuid primary key ,
--   nombre text,
-- );


-- ALTER TABLE courses     ENABLE ROW LEVEL SECURITY;

-- create policy "insercion usuarios autenticados"
-- on auth.users for insert
-- using( auth.user.id = auth.uid())
-- with check(auth.user.id = auth.uid())

-- create policy "lectura publica"
-- on auth.users for select
-- using( auth.role() = 'anon')