CREATE OR REPLACE FUNCTION public.get_profiles_count()
RETURNS integer
LANGUAGE sql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT count(*)::integer FROM public.profiles;
$$;