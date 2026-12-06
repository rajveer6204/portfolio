import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const submitInquiry = async ({ name, email, phone, subject, message }) => {
  if (!isSupabaseConfigured() || !supabase) {
    return {
      success: false,
      isConfigError: true,
      message: 'Supabase environment variables are not configured.'
    };
  }

  try {
    const { error } = await supabase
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
      const isPermissionDenied =
        error.code === '42501' || error.message?.includes('permission denied');
      return {
        success: false,
        isConfigError: false,
        message: isPermissionDenied
          ? 'Permission needed in Supabase: run GRANT USAGE ON SCHEMA public TO anon, authenticated; and GRANT INSERT ON TABLE inquiries TO anon, authenticated; in your SQL Editor.'
          : error.message || 'Failed to save inquiry.'
      };
    }

    return {
      success: true,
      message: "Thank you for reaching out. Your message has been received and I'll get back to you shortly."
    };
  } catch (err) {
    return {
      success: false,
      isConfigError: false,
      message: err.message || 'Unexpected network error.'
    };
  }
};
