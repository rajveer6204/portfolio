import React, { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { submitInquiry } from '../services/inquiryService';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check, Loader2, Database, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { motion } from 'framer-motion';

export const Contact = () => {
  const { personalInfo } = siteConfig;
  const isBackendConnected = isSupabaseConfigured();

  // Form Field States
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    // Honeypot field for spam protection (bots auto-fill this, humans don't see it)
    _honeypot: ''
  });

  // Validation Errors & Interaction state
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Submission Statuses: 'idle' | 'loading' | 'success' | 'error' | 'config_notice'
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Field validation rules
  const validate = (values) => {
    const errs = {};

    // Name validation
    if (!values.name.trim()) {
      errs.name = 'Full name is required';
    } else if (values.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!emailRegex.test(values.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }

    // Phone validation (optional)
    if (values.phone.trim()) {
      const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/;
      if (!phoneRegex.test(values.phone.trim())) {
        errs.phone = 'Please enter a valid phone number or leave blank';
      }
    }

    // Subject validation
    if (!values.subject.trim()) {
      errs.subject = 'Subject is required';
    } else if (values.subject.trim().length < 3) {
      errs.subject = 'Subject must be at least 3 characters';
    }

    // Message validation
    if (!values.message.trim()) {
      errs.message = 'Message cannot be empty';
    } else if (values.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }

    return errs;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validationErrors = validate(formData);
    setErrors(validationErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const validationErrors = validate({ ...formData, [name]: value });
      setErrors(validationErrors);
    }
  };

  const handleCopyEmail = () => {
    const emailToCopy = personalInfo.email.includes('TODO')
      ? 'singhveerraj2302@gmail.com'
      : personalInfo.email;

    navigator.clipboard.writeText(emailToCopy);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleFillDemo = () => {
    setFormData({
      name: 'Alex Sharma',
      email: 'alex.sharma@example.com',
      phone: '+91 98765 43210',
      subject: 'Software Developer Internship Opportunity',
      message: 'Hi Rajveer, I explored NearNest and Sky Vault on your portfolio. We would love to connect with you about an upcoming developer opportunity!',
      _honeypot: ''
    });
    setErrors({});
    setTouched({});
    setStatus('idle');
    setStatusMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched for validation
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
      setStatusMessage('Please fix the highlighted errors before submitting.');
      return;
    }

    // Spam Protection: Honeypot verification
    if (formData._honeypot) {
      console.warn('Spam submission detected and blocked via honeypot.');
      setStatus('error');
      setStatusMessage('Submission flagged as automated spam.');
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    // Execute submission through the Supabase service layer
    const result = await submitInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message
    });

    if (result.success) {
      setStatus('success');
      setStatusMessage('Your inquiry has been successfully saved to the Supabase database! I will get back to you shortly.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', _honeypot: '' });
      setTouched({});
      setErrors({});
    } else if (result.isConfigError) {
      // Website Demo Mode when Supabase env vars are not connected on this host
      setStatus('demo_success');
      setStatusMessage('Demo Mode: Form validation & submission preview succeeded! (Not sent to Supabase because environment variables are not configured on this host).');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', _honeypot: '' });
      setTouched({});
      setErrors({});
    } else {
      // Database error or network failure
      setStatus('error');
      setStatusMessage(result.message || 'Failed to submit inquiry to the database.');
    }
  };

  return (
    <section id="contact" className="relative py-16 lg:py-24 bg-white/60 border-t border-lime-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-lime-100 text-lime-900 text-xs font-semibold uppercase tracking-wider mb-3">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Let's Connect &amp; <span className="text-lime-500">Collaborate</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Have an internship or job opening, a project to build, or just want to discuss technology? 
            Send me a message below.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Info & Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Email Contact Card */}
            <div className="bg-white rounded-3xl p-6 border border-lime-200/70 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-lime-100 text-lime-700 flex items-center justify-center font-bold">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Email Address</h3>
                    <p className="text-base sm:text-lg font-bold text-slate-900 mt-0.5 break-all">
                      {personalInfo.email.includes('TODO') ? 'singhveerraj2302@gmail.com' : personalInfo.email}
                    </p>
                  </div>
                </div>

                {/* Copy Email Button */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl border border-slate-200 hover:border-lime-400 hover:bg-lime-50 text-slate-700 transition-all cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-5 h-5 text-lime-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>

              {copiedEmail && (
                <p className="text-xs text-lime-600 font-semibold mt-2.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Email copied to clipboard!
                </p>
              )}
            </div>

            {/* Location & Status Card */}
            <div className="bg-white rounded-3xl p-6 border border-lime-200/70 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-lime-100 text-lime-700 flex items-center justify-center font-bold">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Location &amp; Availability</h3>
                <p className="text-base font-bold text-slate-900 mt-0.5">{personalInfo.location}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-lime-500 animate-pulse"></span>
                  <span className="text-xs font-medium text-slate-600">{personalInfo.status}</span>
                </div>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="bg-white rounded-3xl p-6 border border-lime-200/70 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                Connect On Developer Platforms
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Profile</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#0077b5] hover:bg-[#006097] text-white text-sm font-medium transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>

            {/* Supabase Status Indicator Box */}
            <div className="p-4 rounded-2xl bg-lime-50/90 border border-lime-200 text-xs text-slate-700 leading-relaxed">
              <div className="flex items-center gap-2 mb-1.5">
                <Database className="w-4 h-4 text-lime-700" />
                <span className="font-bold text-lime-950">
                  Contact Form Mode:
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isBackendConnected ? 'bg-lime-200 text-lime-900' : 'bg-lime-100 text-lime-800 border border-lime-300'}`}>
                  {isBackendConnected ? 'Supabase Connected' : 'Website Demo Mode'}
                </span>
              </div>
              <p className="text-slate-600">
                {isBackendConnected 
                  ? 'All contact form inquiries are saved directly into your Supabase PostgreSQL database.'
                  : 'Interactive demo mode is active on this site. Click "Fill Demo" to test the form, or connect Supabase env variables for live storage.'}
              </p>
            </div>

          </div>

          {/* Right Column: Full Responsive Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-lime-200/80 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950">Send Me a Message</h3>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-lime-100 hover:bg-lime-200 text-lime-900 text-xs font-semibold border border-lime-300 transition-colors cursor-pointer"
                  title="Auto-fill with sample demo data"
                >
                  <Sparkles className="w-3.5 h-3.5 text-lime-700" />
                  <span>Fill Demo</span>
                </button>
              </div>
              <p className="text-sm text-slate-500 mb-6">
                Fill in the details below. All fields with <span className="text-red-500">*</span> are required.
              </p>

              {/* Success Notification Alert */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-lime-50 border border-lime-300 text-lime-900 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-lime-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-bold">Inquiry Saved to Database!</p>
                    <p className="mt-0.5 text-lime-800">{statusMessage}</p>
                  </div>
                </motion.div>
              )}

              {/* Website Demo Mode Alert */}
              {status === 'demo_success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-lime-50 border border-lime-300 text-lime-900 flex items-start gap-3"
                >
                  <Sparkles className="w-5 h-5 text-lime-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-bold">Demo Submission Previewed!</p>
                    <p className="mt-0.5 text-lime-800">{statusMessage}</p>
                  </div>
                </motion.div>
              )}

              {/* Error Notification Alert */}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div className="text-sm w-full">
                    <p className="font-bold">Submission Issue</p>
                    <p className="mt-0.5 text-red-800">{statusMessage}</p>
                    {statusMessage.includes('GRANT') && (
                      <div className="mt-2.5 p-3 bg-red-100/80 rounded-xl text-xs font-mono border border-red-200">
                        <p className="font-semibold text-red-950 font-sans mb-1">
                          Run this query in your Supabase SQL Editor:
                        </p>
                        <code className="text-red-900 font-bold block select-all">
                          GRANT ALL ON TABLE inquiries TO anon, authenticated;<br />
                          GRANT USAGE ON SCHEMA public TO anon, authenticated;
                        </code>
                        <a
                          href="https://supabase.com/dashboard/project/amiiezgmgopvvueqzxej/sql/new"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block mt-2 font-sans font-bold text-red-700 underline hover:text-red-950"
                        >
                          👉 Click here to open your Supabase SQL Editor
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                
                {/* Spam Protection Honeypot Field (Invisible to human users) */}
                <input
                  type="text"
                  name="_honeypot"
                  value={formData._honeypot}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="opacity-0 absolute -z-50 pointer-events-none h-0 w-0"
                />

                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-3 rounded-2xl bg-slate-50 border text-slate-900 placeholder:text-slate-400 text-sm focus:outline-hidden transition-all ${
                        touched.name && errors.name
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-200 focus:border-lime-500 focus:ring-2 focus:ring-lime-200 focus:bg-white'
                      }`}
                    />
                    {touched.name && errors.name && (
                      <p className="text-xs text-red-500 font-medium mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Your Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      placeholder="john@example.com"
                      className={`w-full px-4 py-3 rounded-2xl bg-slate-50 border text-slate-900 placeholder:text-slate-400 text-sm focus:outline-hidden transition-all ${
                        touched.email && errors.email
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-200 focus:border-lime-500 focus:ring-2 focus:ring-lime-200 focus:bg-white'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p className="text-xs text-red-500 font-medium mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Row 2: Phone Number (Optional) & Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone Number (Optional) */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Phone Number <span className="text-slate-400 font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() => handleBlur('phone')}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 rounded-2xl bg-slate-50 border text-slate-900 placeholder:text-slate-400 text-sm focus:outline-hidden transition-all ${
                        touched.phone && errors.phone
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-200 focus:border-lime-500 focus:ring-2 focus:ring-lime-200 focus:bg-white'
                      }`}
                    />
                    {touched.phone && errors.phone && (
                      <p className="text-xs text-red-500 font-medium mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={() => handleBlur('subject')}
                      placeholder="e.g. Job Opportunity / Project Inquiry"
                      className={`w-full px-4 py-3 rounded-2xl bg-slate-50 border text-slate-900 placeholder:text-slate-400 text-sm focus:outline-hidden transition-all ${
                        touched.subject && errors.subject
                          ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                          : 'border-slate-200 focus:border-lime-500 focus:ring-2 focus:ring-lime-200 focus:bg-white'
                      }`}
                    />
                    {touched.subject && errors.subject && (
                      <p className="text-xs text-red-500 font-medium mt-1">{errors.subject}</p>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    placeholder="Tell me about your project, timeline, role details, or any questions..."
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 border text-slate-900 placeholder:text-slate-400 text-sm focus:outline-hidden transition-all resize-y ${
                      touched.message && errors.message
                        ? 'border-red-400 focus:ring-2 focus:ring-red-200'
                        : 'border-slate-200 focus:border-lime-500 focus:ring-2 focus:ring-lime-200 focus:bg-white'
                    }`}
                  ></textarea>
                  {touched.message && errors.message && (
                    <p className="text-xs text-red-500 font-medium mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full inline-flex items-center justify-center gap-2 bg-lime-400 hover:bg-lime-500 disabled:bg-slate-200 disabled:cursor-not-allowed text-slate-950 font-bold py-3.5 px-6 rounded-2xl text-base transition-all duration-200 shadow-md shadow-lime-300/60 hover:shadow-lg hover:shadow-lime-400/40 hover:-translate-y-0.5 cursor-pointer"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Saving to Supabase Database...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-slate-400 pt-2">
                  🔒 Direct integration with your Supabase PostgreSQL database.
                </p>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
