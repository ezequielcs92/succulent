-- Newer Supabase projects no longer grant table privileges to the API roles by default.
-- These grants only open the door to the Data API; the RLS policies in 0001 still decide
-- what each role can see or change (public: published posts and visible products; staff: everything).

grant usage on schema public to anon, authenticated;

grant select on public.posts, public.products to anon, authenticated;
grant insert, update, delete on public.posts, public.products to authenticated;
grant select on public.profiles to authenticated;

grant execute on function public.is_staff() to anon, authenticated;
