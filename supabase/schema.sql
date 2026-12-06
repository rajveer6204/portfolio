-- Create inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Grant permissions so visitors can submit the contact form
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT ON TABLE inquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON TABLE inquiries TO authenticated;

-- Enable Row Level Security (RLS)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public to submit inquiries" ON inquiries;
CREATE POLICY "Allow public to submit inquiries"
    ON inquiries
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

DROP POLICY IF EXISTS "Allow admin to view inquiries" ON inquiries;
CREATE POLICY "Allow admin to view inquiries"
    ON inquiries
    FOR SELECT
    TO authenticated
    USING (true);
