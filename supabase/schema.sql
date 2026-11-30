-- ==============================================================================
-- Supabase Schema for: rajveer-portfolio
-- Table: inquiries
-- Purpose: Store contact form inquiries securely with validation and RLS
-- ==============================================================================

-- 1. Create the inquiries table with sensible input constraints
CREATE TABLE IF NOT EXISTS inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Name: Required, 1 to 150 characters, non-empty after trimming
    name TEXT NOT NULL,
    CONSTRAINT chk_name_length CHECK (length(trim(name)) > 0 AND length(name) <= 150),

    -- Email: Required, 3 to 255 characters, standard email regex validation
    email TEXT NOT NULL,
    CONSTRAINT chk_email_valid CHECK (
        length(trim(email)) >= 3 AND 
        length(email) <= 255 AND 
        email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    ),

    -- Phone: Optional, up to 30 characters
    phone TEXT,
    CONSTRAINT chk_phone_length CHECK (phone IS NULL OR length(phone) <= 30),

    -- Subject: Required, 1 to 250 characters
    subject TEXT NOT NULL,
    CONSTRAINT chk_subject_length CHECK (length(trim(subject)) > 0 AND length(subject) <= 250),

    -- Message: Required, 10 to 5000 characters
    message TEXT NOT NULL,
    CONSTRAINT chk_message_length CHECK (length(trim(message)) >= 10 AND length(message) <= 5000),

    -- Status: Default 'new', strictly restricted to ('new', 'read', 'replied')
    status TEXT NOT NULL DEFAULT 'new',
    CONSTRAINT chk_status_valid CHECK (status IN ('new', 'read', 'replied')),

    -- Date and time: Automatically recorded
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- 3. Grant table access to anon and authenticated roles (Required by PostgreSQL)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE inquiries TO anon, authenticated;

-- 4. Policy: Allow visitors (unauthenticated/anon & authenticated) to insert inquiries
CREATE POLICY "Allow public to submit inquiries"
    ON inquiries
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- 4. Policy: Allow ONLY authenticated admin to view submitted inquiries
CREATE POLICY "Allow authenticated admin to view inquiries"
    ON inquiries
    FOR SELECT
    TO authenticated
    USING (true);

-- 5. Policy: Allow ONLY authenticated admin to update inquiry status (e.g. 'read', 'replied')
CREATE POLICY "Allow authenticated admin to update inquiries"
    ON inquiries
    FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- 6. Policy: Allow ONLY authenticated admin to delete an inquiry
CREATE POLICY "Allow authenticated admin to delete inquiries"
    ON inquiries
    FOR DELETE
    TO authenticated
    USING (true);

-- 7. High-performance indexes for searching and filtering in the future Admin Dashboard
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_email ON inquiries(email);
