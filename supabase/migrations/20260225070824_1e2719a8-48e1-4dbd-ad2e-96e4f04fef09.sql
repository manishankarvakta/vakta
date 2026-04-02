
-- Add foreign key from orders.user_id to profiles.user_id for joins
ALTER TABLE public.orders
ADD CONSTRAINT orders_user_id_profiles_fkey
FOREIGN KEY (user_id) REFERENCES public.profiles(user_id) ON DELETE CASCADE;

-- Allow authenticated users to update orders (for admin confirm/reject)
CREATE POLICY "Authenticated users can update orders"
ON public.orders
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow users to read their own orders
CREATE POLICY "Users can read own orders"
ON public.orders
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);
