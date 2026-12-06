import React, { useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Loader2,
  ShieldCheck,
  ArrowLeft,
  RefreshCw
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { TurnstileWidget, isTurnstileConfigured } from './TurnstileWidget';
import { siteConfig } from '../config/siteConfig';
import { sendVerificationOtp, verifyOtpAndSubmit } from '../services/inquiryService';

export const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const { personalInfo } = siteConfig;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    _honeypot: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileReset, setTurnstileReset] = useState(0);

  // Step state: 'form' | 'otp'
  const [step, setStep] = useState('form');
  const [otp, setOtp] = useState('');
  const [cooldown, setCooldown] = useState(0);

  // Status: 'idle' | 'sending_otp' | 'verifying' | 'success' | 'error'
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // 60-second resend countdown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleTurnstileVerify = useCallback((token) => {
    setTurnstileToken(token);
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken('');
  }, []);

  const validate = (values) => {
    const errs = {};

    if (!values.name.trim()) {
      errs.name = 'Full name is required';
    } else if (values.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!emailRegex.test(values.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }

    if (values.phone.trim()) {
      const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/;
      if (!phoneRegex.test(values.phone.trim())) {
        errs.phone = 'Please enter a valid phone number or leave blank';
      }
    }

    if (!values.subject.trim()) {
      errs.subject = 'Subject is required';
    } else if (values.subject.trim().length < 3) {
      errs.subject = 'Subject must be at least 3 characters';
    }

    if (!values.message.trim()) {
      errs.message = 'Message cannot be empty';
    } else if (values.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }

    return errs;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(formData));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(validate({ ...formData, [name]: value }));
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Step 1: Validate fields + Turnstile, then request 6-digit OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (status === 'sending_otp' || status === 'verifying') return;

    setTouched({
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true
    });

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Please fix the highlighted errors before continuing.');
      return;
    }

    if (formData._honeypot) {
      setStatus('error');
      setStatusMessage('Submission flagged as automated spam.');
      return;
    }

    if (!isTurnstileConfigured()) {
      setStatus('error');
      setStatusMessage('Human verification (VITE_TURNSTILE_SITE_KEY) is not configured yet.');
      return;
    }

    if (!turnstileToken) {
      setStatus('error');
      setStatusMessage('Please complete the human verification check before continuing.');
      return;
    }

    setStatus('sending_otp');
    setStatusMessage('');

    const result = await sendVerificationOtp({
      ...formData,
      turnstileToken
    });

    if (result.success) {
      setStep('otp');
      setOtp('');
      setCooldown(result.cooldownSeconds || 60);
      setStatus('idle');
      setStatusMessage(result.message);
    } else {
      if (result.retryAfter) {
        setCooldown(result.retryAfter);
      }
      setStatus('error');
      setStatusMessage(result.message);
      setTurnstileToken('');
      setTurnstileReset((prev) => prev + 1);
    }
  };

  // Resend OTP during step 2 (respects 60s cooldown)
  const handleResendOtp = async () => {
    if (cooldown > 0 || status === 'sending_otp' || status === 'verifying') return;

    if (!turnstileToken) {
      // Return to form briefly if Turnstile token was already consumed
      setStep('form');
      setTurnstileReset((prev) => prev + 1);
      setStatus('error');
      setStatusMessage('Please complete human verification again to resend a new code.');
      return;
    }

    setStatus('sending_otp');
    setStatusMessage('');

    const result = await sendVerificationOtp({
      ...formData,
      turnstileToken
    });

    if (result.success) {
      setOtp('');
      setCooldown(result.cooldownSeconds || 60);
      setStatus('idle');
      setStatusMessage('A new 6-digit verification code has been sent to your email.');
    } else {
      if (result.retryAfter) setCooldown(result.retryAfter);
      setStatus('error');
      setStatusMessage(result.message);
    }
  };

  // Step 2: Verify 6-digit OTP and submit verified message
  const handleVerifyAndSubmit = async (e) => {
    e.preventDefault();
    if (status === 'verifying' || status === 'sending_otp') return;

    const cleanOtp = otp.replace(/\D/g, '').slice(0, 6);
    if (cleanOtp.length !== 6) {
      setStatus('error');
      setStatusMessage('Please enter the 6-digit verification code sent to your email.');
      return;
    }

    setStatus('verifying');
    setStatusMessage('');

    const result = await verifyOtpAndSubmit({
      ...formData,
      otp: cleanOtp
    });

    if (result.success) {
      setStatus('success');
      setStatusMessage(result.message);
      setStep('form');
      setOtp('');
      setCooldown(0);
      setTurnstileToken('');
      setTurnstileReset((prev) => prev + 1);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', _honeypot: '' });
      setTouched({});
      setErrors({});
    } else {
      setStatus('error');
      setStatusMessage(result.message);
    }
  };

  const isBusy = status === 'sending_otp' || status === 'verifying';

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-white/5 cinema-bg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#E50914] mb-2">
            THE NEXT EPISODE
          </p>
          <h2 className="font-display text-5xl sm:text-7xl text-[#F5F5F1] tracking-wider leading-none mb-3">
            TO BE CONTINUED...
          </h2>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A1A1AA]">
            {personalInfo.name} • {personalInfo.title}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#121218] border border-white/10 rounded-2xl p-6 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E50914]/15 text-[#E50914] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA]">
                    Email
                  </h3>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm sm:text-base font-bold text-[#F5F5F1] hover:text-[#E50914] transition-colors break-all block mt-1"
                  >
                    {personalInfo.email}
                  </a>
                  {copiedEmail && (
                    <span className="text-xs text-emerald-400 font-medium mt-1 block">
                      Copied to clipboard!
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[#F5F5F1] transition-colors cursor-pointer"
                aria-label="Copy email address"
                title="Copy email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="bg-[#121218] border border-white/10 rounded-2xl p-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#E50914]/15 text-[#E50914] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA]">
                  Location
                </h3>
                <p className="text-sm sm:text-base font-bold text-[#F5F5F1] mt-0.5">
                  {personalInfo.location} • Open to Internships &amp; SDE Roles
                </p>
              </div>
            </div>

            <div className="bg-[#121218] border border-white/10 rounded-2xl p-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA] mb-4">
                Connect
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F5F5F1] text-xs sm:text-sm font-semibold border border-white/10 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0077b5]/90 hover:bg-[#0077b5] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-purple-600/80 hover:bg-purple-600 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Verified Contact Form & OTP Flow */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 bg-[#121218] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <h3 className="text-xl font-bold text-[#F5F5F1] mb-1">
              {step === 'otp' ? 'Verify Your Email' : "Let's Build Together"}
            </h3>
            <p className="text-xs text-[#A1A1AA] mb-6">
              {step === 'otp'
                ? `Enter the 6-digit verification code sent to ${formData.email} (expires in 5 minutes).`
                : 'Fields marked with * are required. Email verification protects against spam.'}
            </p>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold">Message Sent!</p>
                  <p className="text-xs text-emerald-300 mt-0.5">{statusMessage}</p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#E50914] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold">Verification / Submission Issue</p>
                  <p className="text-xs text-red-300 mt-0.5">{statusMessage}</p>
                </div>
              </div>
            )}

            {step === 'form' ? (
              <form onSubmit={handleSendOtp} noValidate className="space-y-4">
                <input
                  type="text"
                  name="_honeypot"
                  value={formData._honeypot}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="opacity-0 absolute -z-50 pointer-events-none h-0 w-0"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Name <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      placeholder="Your Name"
                      className={`w-full px-4 py-3 rounded-lg bg-[#07070b] border text-sm text-[#F5F5F1] placeholder:text-[#A1A1AA]/50 focus:outline-hidden transition-colors ${
                        touched.name && errors.name ? 'border-[#E50914]' : 'border-white/10 focus:border-[#E50914]'
                      }`}
                    />
                    {touched.name && errors.name && (
                      <p className="text-xs text-[#E50914] mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Email <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-lg bg-[#07070b] border text-sm text-[#F5F5F1] placeholder:text-[#A1A1AA]/50 focus:outline-hidden transition-colors ${
                        touched.email && errors.email ? 'border-[#E50914]' : 'border-white/10 focus:border-[#E50914]'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p className="text-xs text-[#E50914] mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Phone <span className="text-[#A1A1AA]/60 font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() => handleBlur('phone')}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 rounded-lg bg-[#07070b] border text-sm text-[#F5F5F1] placeholder:text-[#A1A1AA]/50 focus:outline-hidden transition-colors ${
                        touched.phone && errors.phone ? 'border-[#E50914]' : 'border-white/10 focus:border-[#E50914]'
                      }`}
                    />
                    {touched.phone && errors.phone && (
                      <p className="text-xs text-[#E50914] mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                      Subject <span className="text-[#E50914]">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={() => handleBlur('subject')}
                      placeholder="Internship / Collaboration"
                      className={`w-full px-4 py-3 rounded-lg bg-[#07070b] border text-sm text-[#F5F5F1] placeholder:text-[#A1A1AA]/50 focus:outline-hidden transition-colors ${
                        touched.subject && errors.subject ? 'border-[#E50914]' : 'border-white/10 focus:border-[#E50914]'
                      }`}
                    />
                    {touched.subject && errors.subject && (
                      <p className="text-xs text-[#E50914] mt-1">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-1.5">
                    Message <span className="text-[#E50914]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-3 rounded-lg bg-[#07070b] border text-sm text-[#F5F5F1] placeholder:text-[#A1A1AA]/50 focus:outline-hidden transition-colors resize-y ${
                      touched.message && errors.message ? 'border-[#E50914]' : 'border-white/10 focus:border-[#E50914]'
                    }`}
                  />
                  {touched.message && errors.message && (
                    <p className="text-xs text-[#E50914] mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Human Verification (Cloudflare Turnstile) */}
                <div>
                  <TurnstileWidget
                    onVerify={handleTurnstileVerify}
                    onExpire={handleTurnstileExpire}
                    resetTrigger={turnstileReset}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isBusy}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#E50914] hover:bg-[#f6121d] disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base transition-all shadow-[0_6px_25px_rgba(229,9,20,0.35)] cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-white"
                >
                  {status === 'sending_otp' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending Verification Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Step 2: 6-Digit OTP Verification Panel */
              <form onSubmit={handleVerifyAndSubmit} noValidate className="space-y-5">
                <div className="p-4 rounded-xl bg-[#07070b] border border-white/10 flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#E50914] shrink-0" />
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {statusMessage ||
                      `We sent a 6-digit verification code to ${formData.email}. Please enter it below to complete your submission.`}
                  </p>
                </div>

                <div>
                  <label htmlFor="otp" className="block text-xs font-bold uppercase tracking-wider text-[#A1A1AA] mb-2">
                    6-Digit Verification Code <span className="text-[#E50914]">*</span>
                  </label>
                  <input
                    id="otp"
                    name="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    className="w-full px-4 py-3.5 rounded-lg bg-[#07070b] border border-white/15 focus:border-[#E50914] text-center font-mono-code text-2xl tracking-[0.5em] text-[#F5F5F1] placeholder:text-[#A1A1AA]/30 focus:outline-hidden"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={isBusy || otp.length !== 6}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#E50914] hover:bg-[#f6121d] disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-bold text-sm transition-all cursor-pointer"
                  >
                    {status === 'verifying' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Verifying &amp; Sending...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Verify &amp; Submit Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={cooldown > 0 || isBusy}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed text-[#F5F5F1] text-xs font-semibold border border-white/10 transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${status === 'sending_otp' ? 'animate-spin' : ''}`} />
                    <span>{cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStep('form');
                    setStatus('idle');
                    setStatusMessage('');
                    setTurnstileToken('');
                    setTurnstileReset((prev) => prev + 1);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Edit Details</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
