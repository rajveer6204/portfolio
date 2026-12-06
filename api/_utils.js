import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error('Server Supabase configuration is missing (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).');
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured on the server.');
  }
  return new Resend(apiKey);
}

export function getEnvEmails() {
  const ownerEmail = process.env.OWNER_EMAIL;
  const fromEmail = process.env.VERIFIED_FROM_EMAIL;
  if (!ownerEmail || !fromEmail) {
    throw new Error('OWNER_EMAIL or VERIFIED_FROM_EMAIL is not configured on the server.');
  }
  return { ownerEmail, fromEmail };
}

export function sanitizeText(value, maxLen = 5000) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLen);
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactFields({ name, email, phone, subject, message }) {
  const cleanName = sanitizeText(name, 150);
  const cleanEmail = sanitizeText(email, 255).toLowerCase();
  const cleanPhone = sanitizeText(phone || '', 30);
  const cleanSubject = sanitizeText(subject, 250);
  const cleanMessage = sanitizeText(message, 5000);

  if (cleanName.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  if (cleanPhone) {
    const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/;
    if (!phoneRegex.test(cleanPhone)) {
      return { valid: false, error: 'Please enter a valid phone number or leave it blank.' };
    }
  }

  if (cleanSubject.length < 3) {
    return { valid: false, error: 'Subject must be at least 3 characters.' };
  }

  if (cleanMessage.length < 10) {
    return { valid: false, error: 'Message must be at least 10 characters.' };
  }

  return {
    valid: true,
    data: {
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone || null,
      subject: cleanSubject,
      message: cleanMessage
    }
  };
}

export function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export function hashValue(value) {
  const secret = process.env.OTP_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || 'fallback-server-salt';
  return crypto.createHmac('sha256', secret).update(String(value)).digest('hex');
}

export function hashOtp(email, otp) {
  return hashValue(`${email.toLowerCase()}:${otp}`);
}

export function safeEqualHex(a, b) {
  const bufA = Buffer.from(String(a), 'hex');
  const bufB = Buffer.from(String(b), 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function verifyTurnstileToken(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return { ok: false, error: 'TURNSTILE_SECRET_KEY is not configured on the server.' };
  }
  if (!token || typeof token !== 'string') {
    return { ok: false, error: 'Please complete the human verification check.' };
  }

  const formData = new URLSearchParams();
  formData.append('secret', secret);
  formData.append('response', token);
  if (ip && ip !== 'unknown') {
    formData.append('remoteip', ip);
  }

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: formData
  });

  const outcome = await response.json();
  if (!outcome.success) {
    return { ok: false, error: 'Human verification failed. Please try again.' };
  }
  return { ok: true };
}
