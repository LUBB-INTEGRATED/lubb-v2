-- The secret key acts as service_role. It bypasses row level security but still needs table
-- privileges, and this project does not grant them on new public tables by default, so without
-- this /api/lead's insert is refused. anon and authenticated stay without any access.

grant usage on schema public to service_role;
grant select, insert, update on public.leads to service_role;
