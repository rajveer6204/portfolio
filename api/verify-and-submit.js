import {
  getSupabaseAdmin,
  getResendClient,
  getEnvEmails,
  validateContactFields,
  getClientIp,
  hashValue,
  hashOtp,
  safeEqualHex,
  escapeHtml
} from './_utils.js';

const MAX_OTP_ATTEMPTS = 5;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    if (body._honeypot) {
      return res.status(400).json({ success: false, message: 'Automated spam detected.' });
    }

    // 1. Validate & sanitize contact fields
    const validation = validateContactFields(body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, message: validation.error });
    }
    const { name, email, phone, subject, message } = validation.data;

    // 2. Validate 6-digit OTP format
    const rawOtp = String(body.otp || '').trim();
    if (!/^\d{6}$/.test(rawOtp)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid 6-digit OTP.' });
    }

    const supabase = getSupabaseAdmin();

    // 3. Fetch latest unused OTP for this email
    const { data: otpRows, error: fetchErr } = await supabase
      .from('email_otps')
      .select('*')
      .eq('email', email)
      .eq('used', false)
      .order('created_at', { ascending: false })
      .limit(1);

    if (fetchErr) throw fetchErr;

    if (!otpRows || otpRows.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No active verification code found. Please request a new OTP.'
      });
    }

    const otpRecord = otpRows[0];

    // 4. Check expiry (5 minutes)
    if (new Date(otpRecord.expires_at).getTime() <= Date.now()) {
      await supabase.from('email_otps').update({ used: true }).eq('id', otpRecord.id);
      return res.status(400).json({
        success: false,
        expired: true,
        message: 'Verification code has expired. Please request a new OTP.'
      });
    }

    // 5. Check attempt limit
    if (otpRecord.attempts >= MAX_OTP_ATTEMPTS) {
      await supabase.from('email_otps').update({ used: true }).eq('id', otpRecord.id);
      return res.status(429).json({
        success: false,
        locked: true,
        message: 'Too many incorrect attempts. Please request a new verification code.'
      });
    }

    // 6. Compare hashed OTP securely
    const candidateHash = hashOtp(email, rawOtp);
    const isMatch = safeEqualHex(candidateHash, otpRecord.otp_hash);

    if (!isMatch) {
      const nextAttempts = otpRecord.attempts + 1;
      const shouldLock = nextAttempts >= MAX_OTP_ATTEMPTS;

      await supabase
        .from('email_otps')
        .update({ attempts: nextAttempts, used: shouldLock })
        .eq('id', otpRecord.id);

      const remaining = MAX_OTP_ATTEMPTS - nextAttempts;
      return res.status(400).json({
        success: false,
        message: shouldLock
          ? 'Too many incorrect attempts. This code has been invalidated. Please request a new OTP.'
          : `Incorrect verification code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`
      });
    }

    // 7. Mark OTP as used immediately to prevent reuse & duplicate submissions
    const { data: lockedRows, error: lockErr } = await supabase
      .from('email_otps')
      .update({ used: true })
      .eq('id', otpRecord.id)
      .eq('used', false)
      .select('id');

    if (lockErr) throw lockErr;
    if (!lockedRows || lockedRows.length === 0) {
      return res.status(409).json({
        success: false,
        message: 'This verification code has already been used.'
      });
    }

    // 8. Save verified inquiry in Supabase
    const ipHash = hashValue(getClientIp(req));
    const { error: insertErr } = await supabase.from('inquiries').insert([
      {
        name,
        email,
        phone,
        subject,
        message,
        email_verified: true,
        ip_hash: ipHash,
        status: 'new'
      }
    ]);

    if (insertErr) throw insertErr;

    // 9. Send Owner Notification & Visitor Confirmation Emails via Resend
    const resend = getResendClient();
    const { ownerEmail, fromEmail } = getEnvEmails();
    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    const ownerPromise = resend.emails.send({
      from: fromEmail,
      to: [ownerEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0b0b0f; color: #f5f5f1; padding: 28px; border-radius: 12px; border: 1px solid #27272a;">
          <p style="margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #e50914; font-weight: bold;">
            Verified Portfolio Inquiry
          </p>
          <h2 style="margin: 0 0 20px; color: #ffffff;">${escapeHtml(subject)}</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
            <tr><td style="padding: 8px 0; color: #a1a1aa; width: 130px;">Visitor Name:</td><td style="padding: 8px 0; color: #ffffff; font-weight: bold;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 8px 0; color: #a1a1aa;">Verified Email:</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 8px 0; color: #a1a1aa;">Phone Number:</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(phone || 'Not provided')}</td></tr>
            <tr><td style="padding: 8px 0; color: #a1a1aa;">Submitted At:</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(submittedAt)} IST</td></tr>
          </table>
          <div style="padding: 16px; background: #141418; border-left: 3px solid #e50914; border-radius: 6px; white-space: pre-wrap; color: #e4e4e7; font-size: 14px; line-height: 1.6;">
            ${escapeHtml(message)}
          </div>
          <p style="margin-top: 18px; font-size: 12px; color: #a1a1aa;">
            Hit Reply to respond directly to ${escapeHtml(name)} (${escapeHtml(email)}).
          </p>
        </div>
      `
    });

    const visitorPromise = resend.emails.send({
      from: fromEmail,
      to: [email],
      subject: 'Thank You for Contacting Me!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; background: #0b0b0f; color: #f5f5f1; padding: 32px; border-radius: 12px; border: 1px solid #27272a;">
          <h2 style="margin: 0 0 16px; color: #ffffff;">Thank You for Contacting Me!</h2>
          <p style="color: #e4e4e7; font-size: 14px; line-height: 1.7;">
            Hello ${escapeHtml(name)},<br/><br/>
            Thank you for reaching out through my portfolio website.<br/><br/>
            I have successfully received your message and will review it soon.<br/><br/>
            I appreciate your interest in connecting with me.<br/><br/>
            Best Regards,<br/>
            <strong>Rajveer Singh</strong><br/>
            <span style="color: #a1a1aa;">Portfolio Website</span>
          </p>
        </div>
      `
    });

    const [ownerRes, visitorRes] = await Promise.all([ownerPromise, visitorPromise]);
    if (ownerRes.error) {
      throw new Error(ownerRes.error.message || 'Failed to deliver owner notification email.');
    }
    if (visitorRes.error) {
      console.error('Visitor confirmation email error:', visitorRes.error);
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been successfully submitted. A confirmation email has been sent to your inbox.'
    });
  } catch (err) {
    console.error('verify-and-submit error:', err);
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to verify and submit your message.'
    });
  }
}
