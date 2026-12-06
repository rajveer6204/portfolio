import crypto from 'node:crypto';
import {
  getSupabaseAdmin,
  getResendClient,
  getEnvEmails,
  validateContactFields,
  getClientIp,
  hashValue,
  hashOtp,
  verifyTurnstileToken,
  escapeHtml
} from './_utils.js';

const OTP_EXPIRY_MINUTES = 5;
const RESEND_COOLDOWN_SECONDS = 60;
const IP_RATE_LIMIT_MAX = 6;
const IP_RATE_LIMIT_WINDOW_MINUTES = 15;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    // Honeypot check
    if (body._honeypot) {
      return res.status(400).json({ success: false, message: 'Automated spam detected.' });
    }

    // 1. Validate & sanitize fields
    const validation = validateContactFields(body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, message: validation.error });
    }
    const { name, email } = validation.data;

    // 2. Verify Cloudflare Turnstile token on the server
    const clientIp = getClientIp(req);
    const ipHash = hashValue(clientIp);
    const turnstile = await verifyTurnstileToken(body.turnstileToken, clientIp);
    if (!turnstile.ok) {
      return res.status(400).json({ success: false, message: turnstile.error });
    }

    const supabase = getSupabaseAdmin();

    // 3. Server-side IP rate limiting (max 6 OTPs per 15 min per IP)
    const windowStart = new Date(Date.now() - IP_RATE_LIMIT_WINDOW_MINUTES * 60 * 1000).toISOString();
    const { count: ipCount, error: ipErr } = await supabase
      .from('email_otps')
      .select('id', { count: 'exact', head: true })
      .eq('ip_hash', ipHash)
      .gte('created_at', windowStart);

    if (ipErr) throw ipErr;
    if ((ipCount || 0) >= IP_RATE_LIMIT_MAX) {
      return res.status(429).json({
        success: false,
        message: 'Too many verification requests. Please wait a few minutes before trying again.'
      });
    }

    // 4. Enforce 60-second resend cooldown per email
    const { data: recentOtps, error: recentErr } = await supabase
      .from('email_otps')
      .select('id, last_sent_at')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(1);

    if (recentErr) throw recentErr;

    if (recentOtps && recentOtps.length > 0) {
      const elapsedSec = Math.floor((Date.now() - new Date(recentOtps[0].last_sent_at).getTime()) / 1000);
      if (elapsedSec < RESEND_COOLDOWN_SECONDS) {
        const waitSec = RESEND_COOLDOWN_SECONDS - elapsedSec;
        return res.status(429).json({
          success: false,
          retryAfter: waitSec,
          message: `Please wait ${waitSec} seconds before requesting a new verification code.`
        });
      }
    }

    // 5. Invalidate any previous unused OTPs for this email
    await supabase
      .from('email_otps')
      .update({ used: true })
      .eq('email', email)
      .eq('used', false);

    // 6. Generate 6-digit OTP and store only its HMAC-SHA256 hash
    const otp = String(crypto.randomInt(100000, 1000000));
    const otpHash = hashOtp(email, otp);
    const nowIso = new Date().toISOString();
    const expiresAtIso = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000).toISOString();

    const { error: insertErr } = await supabase.from('email_otps').insert([
      {
        email,
        otp_hash: otpHash,
        ip_hash: ipHash,
        attempts: 0,
        used: false,
        last_sent_at: nowIso,
        expires_at: expiresAtIso
      }
    ]);

    if (insertErr) throw insertErr;

    // 7. Send OTP email via Resend
    const resend = getResendClient();
    const { fromEmail } = getEnvEmails();

    const { error: emailErr } = await resend.emails.send({
      from: fromEmail,
      to: [email],
      subject: 'Your Verification Code — Rajveer Singh Portfolio',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #0b0b0f; color: #f5f5f1; padding: 32px; border-radius: 12px; border: 1px solid #27272a;">
          <h2 style="margin: 0 0 12px; color: #ffffff;">Verify Your Email Address</h2>
          <p style="color: #a1a1aa; font-size: 14px; line-height: 1.6;">
            Hello ${escapeHtml(name)},<br/><br/>
            Use the 6-digit verification code below to confirm your email and submit your message on Rajveer Singh's portfolio:
          </p>
          <div style="margin: 24px 0; padding: 16px; background: #141418; border: 1px solid #e50914; border-radius: 8px; text-align: center;">
            <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #ffffff;">${otp}</span>
          </div>
          <p style="color: #a1a1aa; font-size: 12px;">
            This code expires in <strong>5 minutes</strong>. If you did not request this, you can safely ignore this email.
          </p>
        </div>
      `
    });

    if (emailErr) {
      throw new Error(emailErr.message || 'Failed to send verification email.');
    }

    return res.status(200).json({
      success: true,
      cooldownSeconds: RESEND_COOLDOWN_SECONDS,
      expiresInMinutes: OTP_EXPIRY_MINUTES,
      message: `A 6-digit verification code has been sent to ${email}.`
    });
  } catch (err) {
    console.error('send-otp error:', err);
    return res.status(500).json({
      success: false,
      message: err.message || 'Failed to send verification code.'
    });
  }
}
