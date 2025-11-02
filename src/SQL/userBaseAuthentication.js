// -- 1. EXTENSIONS (Run this first if not already done)
// CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
// ------------------------------------------------------------------------------------------------------------------------------------------------
// -- 2. TABLES CREATION
// ------------------------------------------------------------------------------------------------------------------------------------------------

// -- A. USER PROFILES TABLE
// -- Stores role information for access control
// CREATE TABLE public.user_profiles (
//   id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
//   username text,
//   role text NOT NULL DEFAULT 'user', -- 'user', 'vendor_pending', 'vendor_active', 'admin'
//   is_active boolean NOT NULL DEFAULT TRUE, -- For admin to deactivate accounts
//   created_at timestamp with time zone DEFAULT now() NOT NULL
// );

// -- B. VENDORS TABLE
// -- Stores details about approved vendors/stores (Links to user_profiles where role is 'vendor_active')
// CREATE TABLE public.vendors (
//   vendor_id uuid NOT NULL REFERENCES public.user_profiles(id) PRIMARY KEY,
//   store_name text NOT NULL UNIQUE,
//   description text,
//   is_approved boolean NOT NULL DEFAULT FALSE, -- Redundant check, but useful
//   contact_email text,
//   created_at timestamp with time zone DEFAULT now() NOT NULL
// );

// -- C. PRODUCTS TABLE
// -- Stores product listings (vendor_id links to the creator/owner)
// CREATE TABLE public.products (
//   id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
//   vendor_id uuid NOT NULL REFERENCES public.vendors(vendor_id) ON DELETE CASCADE,
//   name text NOT NULL,
//   price numeric NOT NULL,
//   stock integer NOT NULL DEFAULT 0,
//   description text,
//   is_published boolean NOT NULL DEFAULT TRUE,
//   created_at timestamp with time zone DEFAULT now() NOT NULL
// );

// ------------------------------------------------------------------------------------------------------------------------------------------------
// -- 3. AUTOMATIC PROFILE CREATION TRIGGER/FUNCTION
// ------------------------------------------------------------------------------------------------------------------------------------------------

// -- Function to create a user_profile entry upon new user signup
// CREATE OR REPLACE FUNCTION public.handle_new_user()
// RETURNS trigger AS $$
// BEGIN
//   INSERT INTO public.user_profiles (id, username, role)
//   VALUES (new.id, new.email, 'user'); -- Default role 'user'
//   RETURN new;
// END;
// $$ LANGUAGE plpgsql SECURITY DEFINER;

// -- Trigger to call the function after a new user is created in auth.users
// CREATE TRIGGER on_auth_user_created
//   AFTER INSERT ON auth.users
//   FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

// ------------------------------------------------------------------------------------------------------------------------------------------------
// -- 4. ADMIN SETUP (Manual Login) - সংশোধিত অংশ
// ------------------------------------------------------------------------------------------------------------------------------------------------

// -- !! সতর্কতা: নিশ্চিত করুন যে airinakhternila@gmail.com ইউজারটি Auth UI-তে তৈরি করা আছে !!
// INSERT INTO public.user_profiles (id, username, role)
// VALUES (
//     (SELECT id FROM auth.users WHERE email = 'airinakhternila@gmail.com' LIMIT 1), -- নতুন অ্যাডমিন ইমেইল ব্যবহার
//     'AdminUser', -- Username
//     'admin'
// )
// -- যদি ইউজার প্রোফাইল আগে থেকেই থাকে (ট্রিগারের কারণে), তবে শুধু রোল আপডেট করো
// ON CONFLICT (id) DO UPDATE SET role = 'admin', username = 'AdminUser';

// ------------------------------------------------------------------------------------------------------------------------------------------------
// -- 5. ROW LEVEL SECURITY (RLS) POLICIES
// ------------------------------------------------------------------------------------------------------------------------------------------------

// -- !! REMEMBER TO ENABLE RLS ON EACH TABLE FIRST !!

// -- Function to get the current user's role (used in policies)
// CREATE OR REPLACE FUNCTION public.get_user_role(user_id uuid)
// RETURNS text
// LANGUAGE sql
// AS $$
//   SELECT role FROM public.user_profiles WHERE id = user_id;
// $$;


// -- A. USER PROFILES POLICIES
// CREATE POLICY "Admins can view all user profiles" ON public.user_profiles
//   FOR SELECT USING (get_user_role(auth.uid()) = 'admin');

// CREATE POLICY "Users can view their own profile" ON public.user_profiles
//   FOR SELECT USING (auth.uid() = id);

// CREATE POLICY "Admins can modify any user profile (roles/active status)" ON public.user_profiles
//   FOR UPDATE USING (get_user_role(auth.uid()) = 'admin');


// -- B. VENDORS POLICIES
// CREATE POLICY "Admins have full access to vendors" ON public.vendors
//   FOR ALL USING (get_user_role(auth.uid()) = 'admin');

// CREATE POLICY "Active vendors can manage their own store details" ON public.vendors
//   FOR UPDATE USING (auth.uid() = vendor_id AND get_user_role(auth.uid()) = 'vendor_active');

// CREATE POLICY "Pending/New vendors can insert their store details for review" ON public.vendors
//   FOR INSERT WITH CHECK (get_user_role(auth.uid()) IN ('vendor_pending', 'vendor_active'));


// -- C. PRODUCTS POLICIES
// CREATE POLICY "Public users can view all published products" ON public.products
//   FOR SELECT USING (is_published = TRUE);

// CREATE POLICY "Admins have full access to all products" ON public.products
//   FOR ALL USING (get_user_role(auth.uid()) = 'admin');

// CREATE POLICY "Active vendors can manage their own products" ON public.products
//   FOR ALL -- SELECT, INSERT, UPDATE, DELETE
//   USING (
//     get_user_role(auth.uid()) = 'vendor_active'
//     AND vendor_id = auth.uid()
//   );



// -- 1. EXTENSIONS (Run this first if not already done)
// CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
// ------------------------------------------------------------------------------------------------------------------------------------------------
// -- 2. TABLES CREATION
// -----------------------------------------------------------------------------------------------------------------------------
// -- A. USER PROFILES TABLE
// -- Stores role information for access control
// CREATE TABLE public.user_profiles (
//   id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
//   username text,
//   role text NOT NULL DEFAULT 'user', -- 'user', 'vendor_pending', 'vendor_active', 'admin'
//   is_active boolean NOT NULL DEFAULT TRUE, -- For admin to deactivate accounts
//   created_at timestamp with time zone DEFAULT now() NOT NULL
// );

// -- B. VENDORS TABLE
// -- Stores details about approved vendors/stores (Links to user_profiles where role is 'vendor_active')
// CREATE TABLE public.vendors (
//     vendor_id uuid NOT NULL REFERENCES public.user_profiles(id) PRIMARY KEY,
//     store_name text NOT NULL UNIQUE,
//     owner_name text NOT NULL, -- New: From Owner Name
//     phone_number text NOT NULL UNIQUE, -- New: From Phone Number (Storing as text for leading zeros/formatting)
//     trade_license_no text NOT NULL UNIQUE, -- New: From Trade License No.
//     tin_no text UNIQUE, -- New: From TIN (nullable, assuming it might not be mandatory/available for all)
//     address_street text NOT NULL, -- New: From Address
//     address_district text NOT NULL, -- New: From District
//     address_thana text, -- New: From Thana (nullable)
//     address_union_ward text, -- New: From Union/Ward (nullable)
//     business_type text NOT NULL, -- New: From Business Type
//     showroom_size text, -- New: From Showroom Size (nullable)
//     notes text, -- New: From Additional Notes
    
//     -- The existing columns you provided:
//     description text,
//     is_approved boolean NOT NULL DEFAULT FALSE,
//     created_at timestamp with time zone DEFAULT now() NOT NULL
// );

// -- Function to create a user_profile entry upon new user signup
// CREATE OR REPLACE FUNCTION public.handle_new_user()
// RETURNS trigger AS $$
// BEGIN
//   INSERT INTO public.user_profiles (id, username, role)
//   VALUES (new.id, new.email, 'user'); -- Default role 'user'
//   RETURN new;
// END;
// $$ LANGUAGE plpgsql SECURITY DEFINER;

// -- Trigger to call the function after a new user is created in auth.users
// CREATE TRIGGER on_auth_user_created
//   AFTER INSERT ON auth.users
//   FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

//   -- 4. ADMIN SETUP (Manual Login) - সংশোধিত অংশ
// -----------------------------------------------------------------------------------------------------------------------------
// INSERT INTO public.user_profiles (id, username, role)
// VALUES (
//     (SELECT id FROM auth.users WHERE email = 'airinakhternila@gmail.com' LIMIT 1), -- নতুন অ্যাডমিন ইমেইল ব্যবহার
//     'AdminUser', -- Username
//     'admin'
// )
// -- যদি ইউজার প্রোফাইল আগে থেকেই থাকে (ট্রিগারের কারণে), তবে শুধু রোল আপডেট করো
// ON CONFLICT (id) DO UPDATE SET role = 'admin', username = 'AdminUser';

// -- 5. ROW LEVEL SECURITY (RLS) POLICIES
// ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
// ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;

// -- Function to get the current user's role (used in policies)
// CREATE OR REPLACE FUNCTION public.get_user_role(user_id uuid)
// RETURNS text
// LANGUAGE sql
// AS $$
//   SELECT role FROM public.user_profiles WHERE id = user_id;
// $$;

// -- 1. Create a function to refresh the JWT when the role changes
// CREATE OR REPLACE FUNCTION public.refresh_jwt_on_role_change()
// RETURNS trigger AS $$
// BEGIN
//     -- Only run if the role has actually changed
//     IF NEW.role IS DISTINCT FROM OLD.role THEN
//         -- The `supabase_extra_jwt_claims` table is a hidden table 
//         -- where you insert the claims you want to be included in the next JWT.
//         INSERT INTO auth.jwt_claims (user_id, claims)
//         VALUES (NEW.id, jsonb_build_object('user_role', NEW.role))
//         ON CONFLICT (user_id) DO UPDATE
//         SET claims = jsonb_build_object('user_role', NEW.role);
//     END IF;
//     RETURN NEW;
// END;
// $$ LANGUAGE plpgsql SECURITY DEFINER;

// -- 2. Create a trigger on the user_profiles table
// CREATE TRIGGER on_user_profile_role_update
// AFTER UPDATE OF role ON public.user_profiles
// FOR EACH ROW EXECUTE PROCEDURE public.refresh_jwt_on_role_change();

// -- 3. Modify get_user_role function (The Performance Boost!)
// -- This function now reads the role directly from the JWT payload (user_role claim)
// CREATE OR REPLACE FUNCTION public.get_user_role() -- Note: no more user_id argument!
// RETURNS text
// LANGUAGE sql
// AS $$
//     -- auth.jwt() returns the entire JWT payload as JSON
//     SELECT auth.jwt() ->> 'user_role'; 
// $$;

// -- Admins can view all user profiles (SELECT)
// CREATE POLICY "Admins can view all user profiles" ON public.user_profiles
//   FOR SELECT USING (get_user_role() = 'admin');

// -- Users can view their own profile (SELECT)
// CREATE POLICY "Users can view their own profile" ON public.user_profiles
//   FOR SELECT USING (auth.uid() = id);

// -- Admins can modify any user profile (UPDATE)
// CREATE POLICY "Admins can modify any user profile (roles/active status)" ON public.user_profiles
//   FOR UPDATE USING (get_user_role() = 'admin');

// -- B. VENDORS POLICIES

// -- Admins have full access to vendors (ALL: SELECT, INSERT, UPDATE, DELETE)
// CREATE POLICY "Admins have full access to vendors" ON public.vendors
//   FOR ALL USING (get_user_role() = 'admin');

// -- Active vendors can manage their own store details (UPDATE)
// CREATE POLICY "Active vendors can manage their own store details" ON public.vendors
//   FOR UPDATE USING (auth.uid() = vendor_id AND get_user_role() = 'vendor_active');

// -- Pending/New vendors can insert their store details for review (INSERT)
// CREATE POLICY "Pending/New vendors can insert their store details for review" ON public.vendors
//   FOR INSERT WITH CHECK (get_user_role() IN ('vendor_pending', 'vendor_active'));
