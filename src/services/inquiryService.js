import { supabase, isSupabaseConfigured } from '../lib/supabase';

/**
 * Submits a new inquiry to the 'inquiries' table in Supabase.
 *
 * @param {Object} params
 * @param {string} params.name - Sender's full name
 * @param {string} params.email - Sender's email address
 * @param {string} [params.phone] - Optional phone number
 * @param {string} params.subject - Message subject
 * @param {string} params.message - Message body content
 * @returns {Promise<{ success: boolean, message: string, isConfigError?: boolean, data?: any }>}
 */
export const submitInquiry = async ({ name, email, phone, subject, message }) => {
  // Step 1: Check if Supabase keys exist in .env
  if (!isSupabaseConfigured() || !supabase) {
    return {
      success: false,
      isConfigError: true,
      message: 'Supabase credentials are not configured in your .env file yet. Follow the steps below to connect your "rajveer-portfolio" project.'
    };
  }

  // Step 2: Insert the record into Supabase PostgreSQL database
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .insert([
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone && phone.trim() ? phone.trim() : null,
          subject: subject.trim(),
          message: message.trim(),
          status: 'new'
        }
      ]);

    if (error) {
      console.error('Supabase Database Error:', error);
      const isPermissionDenied = error.code === '42501' || error.message?.includes('permission denied');
      return {
        success: false,
        isConfigError: false,
        isPermissionError: isPermissionDenied,
        message: isPermissionDenied
          ? 'PostgreSQL Permission Needed: In your Supabase SQL Editor, run: GRANT ALL ON TABLE inquiries TO anon, authenticated; to allow submissions.'
          : (error.message || 'Database error: failed to insert inquiry.')
      };
    }

    return {
      success: true,
      data,
      message: 'Your inquiry was successfully saved to the Supabase database!'
    };
  } catch (err) {
    console.error('Connection exception:', err);
    return {
      success: false,
      isConfigError: false,
      message: err.message || 'An unexpected connection error occurred.'
    };
  }
};

/**
 * Fetches inquiries for the private Admin Dashboard.
 * Prepared for future dashboard integration.
 */
export const fetchInquiries = async ({ statusFilter = 'all', searchQuery = '' } = {}) => {
  if (!isSupabaseConfigured() || !supabase) {
    return { success: false, data: [], message: 'Supabase not configured' };
  }

  try {
    let query = supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (statusFilter && statusFilter !== 'all') {
      query = query.eq('status', statusFilter.toLowerCase());
    }

    if (searchQuery) {
      query = query.or(`name.ilike.%${searchQuery}%,email.ilike.%${searchQuery}%,subject.ilike.%${searchQuery}%`);
    }

    const { data, error } = await query;
    if (error) throw error;

    return { success: true, data, message: 'Inquiries fetched successfully' };
  } catch (err) {
    return { success: false, data: [], message: err.message };
  }
};

/**
 * Updates an inquiry's status (new, read, replied).
 */
export const updateInquiryStatus = async (id, newStatus) => {
  if (!isSupabaseConfigured() || !supabase) return { success: false };
  const { data, error } = await supabase
    .from('inquiries')
    .update({ status: newStatus.toLowerCase() })
    .eq('id', id);
  return { success: !error, error };
};

/**
 * Deletes an inquiry by ID.
 */
export const deleteInquiry = async (id) => {
  if (!isSupabaseConfigured() || !supabase) return { success: false };
  const { error } = await supabase
    .from('inquiries')
    .delete()
    .eq('id', id);
  return { success: !error, error };
};
