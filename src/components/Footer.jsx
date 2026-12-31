import { ArrowUp, Sparkles } from 'lucide-react';
import { GitHubLogo, LinkedInLogo, LeetCodeLogo } from './BrandIcons.jsx';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-violet-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-12 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-2">
            <div className="inline-flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-accent text-white">
                <Sparkles size={13} aria-hidden="true" />
              </span>
              <span className="font-headline text-[24px] font-semibold text-white">
                Chaudhuri Parvez Mustakin
              </span>
            </div>
            <span className="font-body text-body-sm text-slate-400">
              Full Stack Developer (MERN) · B.Tech CSE · Brainware University
            </span>
          </div>

          <div className="md:col-span-4 flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-slate-400 uppercase tracking-wider">
              Direct Contact
            </span>
            <a
              href="mailto:chaudhuriparvezmustakin@gmail.com"
              className="font-body text-body-sm text-slate-200 hover:text-cyan-300 transition-colors break-all"
            >
              chaudhuriparvezmustakin@gmail.com
            </a>
            <a
              href="tel:+916296608550"
              className="font-body text-body-sm text-slate-200 hover:text-cyan-300 transition-colors tabular-nums"
            >
              +91 6296608550
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col md:items-end gap-3">
            <span className="font-label text-label-sm text-slate-400 uppercase tracking-wider">
              Connect
            </span>
            <div className="flex flex-wrap md:justify-end gap-2.5">
              <a
                href="https://github.com/chaudhuriparvezmustakin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 text-white hover:border-slate-500 hover:-translate-y-0.5 transition-all"
              >
                <GitHubLogo className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/chaudhuri-parvez-mustakin-aa572a362"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-slate-700 hover:-translate-y-0.5 transition-all"
              >
                <LinkedInLogo className="w-4 h-4" />
              </a>
              <a
                href="https://leetcode.com/u/chaudhuriparvezmustakin/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-slate-700 hover:-translate-y-0.5 transition-all"
              >
                <LeetCodeLogo className="w-4 h-4" />
              </a>
            </div>
            <a
              href="#home"
              className="mt-1 inline-flex items-center gap-1.5 font-label text-label-sm text-cyan-300 hover:text-white transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="font-label text-label-sm text-slate-400">
            © {year} Chaudhuri Parvez Mustakin. All rights reserved.
          </p>
          <p className="font-label text-label-sm text-slate-400">
            Kolkata, West Bengal, India
          </p>
        </div>
      </div>
    </footer>
  );
}
