-- SQL Database Schema for NGO Volunteer Connect
-- You can run this script directly in your Supabase SQL Editor.

-- --------------------------------------------------
-- 1. Create Tables
-- --------------------------------------------------

-- Create profiles table (links to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('volunteer', 'ngo')),
    skills TEXT, -- Only relevant for volunteers
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create opportunities table (hosted by NGOs)
CREATE TABLE IF NOT EXISTS public.opportunities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ngo_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('remote', 'in-person', 'hybrid')),
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create signups table (volunteers applying to opportunities)
CREATE TABLE IF NOT EXISTS public.signups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE NOT NULL,
    volunteer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    -- Prevent duplicate signups for the same volunteer + opportunity
    CONSTRAINT unique_opportunity_volunteer UNIQUE (opportunity_id, volunteer_id)
);

-- --------------------------------------------------
-- 2. Enable Row Level Security (RLS)
-- --------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.signups ENABLE ROW LEVEL SECURITY;

-- --------------------------------------------------
-- 3. Define RLS Policies
-- --------------------------------------------------

-- Profiles Policies
CREATE POLICY "Allow public read profiles" ON public.profiles
    FOR SELECT USING (true);

CREATE POLICY "Allow users to insert their own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Allow users to update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);


-- Opportunities Policies
CREATE POLICY "Allow public read opportunities" ON public.opportunities
    FOR SELECT USING (true);

CREATE POLICY "Allow NGOs to insert opportunities" ON public.opportunities
    FOR INSERT WITH CHECK (
        auth.uid() = ngo_id AND 
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role = 'ngo'
        )
    );

CREATE POLICY "Allow NGOs to update/delete their own opportunities" ON public.opportunities
    FOR ALL USING (auth.uid() = ngo_id);


-- Signups Policies
CREATE POLICY "Allow volunteers to view their own signups" ON public.signups
    FOR SELECT USING (
        auth.uid() = volunteer_id OR 
        EXISTS (
            SELECT 1 FROM public.opportunities 
            WHERE id = opportunity_id AND ngo_id = auth.uid()
        )
    );

CREATE POLICY "Allow volunteers to sign up" ON public.signups
    FOR INSERT WITH CHECK (
        auth.uid() = volunteer_id AND 
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE id = auth.uid() AND role = 'volunteer'
        )
    );

CREATE POLICY "Allow NGOs to approve/decline signups" ON public.signups
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.opportunities 
            WHERE id = opportunity_id AND ngo_id = auth.uid()
        )
    );

CREATE POLICY "Allow volunteers to cancel pending signups" ON public.signups
    FOR DELETE USING (
        auth.uid() = volunteer_id AND status = 'pending'
    );
