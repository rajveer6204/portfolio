-- ==============================================================================
-- Supabase Schema for: rajveer-portfolio (Verified Contact & OTP System)
-- ==============================================================================

-- 1. Inquiries table (stores only OTP-verified submissions)
CREATE TABLE IF NOT EXISTS inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    email_verified BOOLEAN NOT NULL DEFAULT true,
    ip_hash TEXT,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- If inquiries table already exists from earlier phase, add new columns safely
ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS email_verified BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE inquiries ADD COLUMN IF NOT EXISTS ip_hash TEXT;

-- Enable Row Level Security on inquiries
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Only authenticated admin can read/update/delete inquiries
-- Server-side Vercel API routes use SUPABASE_SERVICE_ROLE_KEY to insert verified inquiries
DROP POLICY IF EXISTS "Allow admin to view inquiries" ON inquiries;
CREATE POLICY "Allow admin to view inquiries"
    ON inquiries
    FOR SELECT
    TO authenticated
    USING (true);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);

-- 2. Email OTPs table (server-only, never exposed to public anon role)
CREATE TABLE IF NOT EXISTS email_otps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL,
    otp_hash TEXT NOT NULL,
    ip_hash TEXT,
    attempts INTEGER NOT NULL DEFAULT 0,
    used BOOLEAN NOT NULL DEFAULT false,
    last_sent_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Lock down email_otps completely: RLS enabled with NO public policies
ALTER TABLE email_otps ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_email_otps_email_created ON email_otps(email, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_email_otps_ip_created ON email_otps(ip_hash, created_at DESC);
