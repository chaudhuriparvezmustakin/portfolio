import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Send,
  Loader2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { GitHubLogo, LinkedInLogo, LeetCodeLogo } from '../components/BrandIcons.jsx';

const RECIPIENT_EMAIL = 'chaudhuriparvezmustakin@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [fallbackMailto, setFallbackMailto] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== 'idle') setStatus('idle');
  };

  const buildMailtoUrl = (data) => {
    const subject = encodeURIComponent(
      data.subject.trim() || `Portfolio Inquiry from ${data.fullName.trim()}`
    );
    const body = encodeURIComponent(
      [
        'Hello Chaudhuri,',
        '',
        data.message.trim(),
        '',
        '—',
        `Name: ${data.fullName.trim()}`,
        `Reply Email: ${data.email.trim()}`,
      ].join('\n')
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const mailto = buildMailtoUrl(formData);
    setFallbackMailto(mailto);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          _subject:
            formData.subject.trim() || `Portfolio Inquiry from ${formData.fullName.trim()}`,
          message: formData.message.trim(),
          _replyto: formData.email.trim(),
          _captcha: 'false',
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && (!result || result.success !== 'false')) {
        setStatus('success');
        setFormData(INITIAL_FORM);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-mesh-glory py-section-md lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT COLUMN (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-5 flex flex-col gap-6 min-w-0"
          >
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-indigo-600 uppercase tracking-wider">
                Contact
              </span>
              <h2
                id="contact-heading"
                className="font-headline text-headline-lg-mobile lg:text-display-md text-slate-900 text-balance"
              >
                Let&apos;s build something <span className="text-gradient-brand">meaningful.</span>
              </h2>
            </div>

            <p className="font-body text-body-md text-slate-600 max-w-prose text-pretty">
              I&apos;m open to discussing entry-level Software Developer roles, internships, collaborations, and interesting full-stack projects.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${RECIPIENT_EMAIL}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-sm hover:border-blue-300 hover:shadow-md transition-all text-slate-800"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 shrink-0">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <span className="font-body text-body-sm font-medium break-all">
                  {RECIPIENT_EMAIL}
                </span>
              </a>

              <a
                href="tel:+916296608550"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-sm hover:border-violet-300 hover:shadow-md transition-all text-slate-800"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-violet-50 text-violet-600 border border-violet-100 shrink-0">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <span className="font-body text-body-sm font-medium tabular-nums">
                  +91 6296608550
                </span>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-sm text-slate-700">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 shrink-0">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <span className="font-body text-body-sm font-medium">
                  Kolkata, West Bengal
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="https://github.com/chaudhuriparvezmustakin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 text-slate-800 border border-slate-200 shadow-sm font-label text-label-sm hover:border-slate-400 hover:-translate-y-0.5 transition-all"
              >
                <GitHubLogo className="w-4 h-4 text-slate-900" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/chaudhuri-parvez-mustakin-aa572a362"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 text-slate-800 border border-slate-200 shadow-sm font-label text-label-sm hover:border-blue-300 hover:-translate-y-0.5 transition-all"
              >
                <LinkedInLogo className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://leetcode.com/u/chaudhuriparvezmustakin/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 text-slate-800 border border-slate-200 shadow-sm font-label text-label-sm hover:border-amber-300 hover:-translate-y-0.5 transition-all"
              >
                <LeetCodeLogo className="w-4 h-4" />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN – Live AJAX Email Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white/90 backdrop-blur-md border border-white rounded-3xl p-6 md:p-9 shadow-[0_16px_50px_rgba(79,70,229,0.1)] ring-1 ring-indigo-100/80 grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-label-sm font-medium text-slate-700">
                  Full Name
                </span>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50/90 border border-slate-200 text-body-md text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </label>

              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-label-sm font-medium text-slate-700">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <Mail
                    size={17}
                    aria-hidden="true"
                    className="absolute left-3.5 text-slate-400 pointer-events-none"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    inputMode="email"
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50/90 border border-slate-200 text-body-md text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>
              </label>

              <label className="md:col-span-2 flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-label-sm font-medium text-slate-700">Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Software Developer Role / Internship / Collaboration"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50/90 border border-slate-200 text-body-md text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </label>

              <label className="md:col-span-2 flex flex-col gap-1.5 min-w-0">
                <span className="font-label text-label-sm font-medium text-slate-700">Message</span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50/90 border border-slate-200 text-body-md text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 resize-y transition-all"
                />
              </label>

              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                <div role="status" className="min-w-0 flex-1">
                  {status === 'success' && (
                    <span className="inline-flex items-center gap-1.5 font-body text-body-sm font-medium text-emerald-700">
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>Email sent successfully! I&apos;ll reply soon.</span>
                    </span>
                  )}

                  {status === 'error' && (
                    <div className="inline-flex flex-wrap items-center gap-1.5 font-body text-body-sm font-medium text-rose-600">
                      <AlertCircle size={17} aria-hidden="true" />
                      <span>Could not send automatically.</span>
                      {fallbackMailto && (
                        <a
                          href={fallbackMailto}
                          className="inline-flex items-center gap-1 underline text-indigo-700 hover:text-indigo-900"
                        >
                          <span>Send via Mail App</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}

                  {(status === 'idle' || status === 'sending') && (
                    <span className="font-body text-body-sm text-slate-500">
                      Delivers directly to {RECIPIENT_EMAIL}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-accent text-white font-body text-label-lg font-semibold shadow-lg shadow-pink-500/20 hover:shadow-xl hover:shadow-indigo-600/30 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Email</span>
                      <Send size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
