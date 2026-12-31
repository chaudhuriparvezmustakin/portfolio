import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 px-3 sm:px-5 pt-3">
      <div className="max-w-7xl mx-auto rounded-2xl bg-slate-950/90 backdrop-blur-xl border border-white/10 shadow-[0_14px_40px_rgba(15,23,42,0.28)] px-4 sm:px-5 py-2.5 flex items-center justify-between gap-4">
        {/* Brand: Photo Logo + Full Name */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="inline-flex items-center gap-2.5 min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 rounded-full pr-1"
          aria-label="Chaudhuri Parvez Mustakin — Home"
        >
          <span className="p-[2px] rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 shadow-md shadow-violet-500/30 shrink-0">
            <img
              src="/images/profile.jpg"
              alt="Chaudhuri Parvez Mustakin"
              className="w-8 h-8 rounded-full object-cover object-top bg-slate-900 block"
            />
          </span>
          <span className="font-headline text-[18px] sm:text-[20px] xl:text-[22px] font-semibold text-white tracking-tight truncate">
            Chaudhuri{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 bg-clip-text text-transparent">
              Parvez Mustakin
            </span>
          </span>
        </a>

        {/* Desktop Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/10 shrink-0"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative px-3.5 py-1.5 rounded-full font-body text-[13px] font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600/90 via-violet-600/90 to-fuchsia-600/90 text-white shadow-sm shadow-violet-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Resume CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="/resume.pdf"
            download="Chaudhuri-Parvez-Mustakin-Resume.pdf"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white text-slate-950 font-body text-[13px] font-semibold whitespace-nowrap shadow-md shadow-cyan-500/15 hover:bg-cyan-50 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <Download size={14} className="text-violet-600" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center justify-end shrink-0">
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Dark Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden mt-2 max-w-7xl mx-auto rounded-2xl border border-white/10 bg-slate-950/95 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            <nav aria-label="Mobile navigation" className="p-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`py-2.5 px-3.5 rounded-xl font-body text-body-md font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600/80 via-violet-600/80 to-fuchsia-600/80 text-white'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="/resume.pdf"
                download="Chaudhuri-Parvez-Mustakin-Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 font-body text-label-lg font-semibold shadow-sm"
              >
                <Download size={16} className="text-violet-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
