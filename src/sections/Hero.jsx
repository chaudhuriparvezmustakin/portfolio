import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Sparkles,
  GraduationCap,
  MapPin,
  Download,
} from 'lucide-react';
import {
  GitHubLogo,
  LinkedInLogo,
  LeetCodeLogo,
  ReactLogo,
  NodeJsLogo,
  MongoDbLogo,
  CppLogo,
} from '../components/BrandIcons.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.2, 0, 0, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-mesh-hero border-b border-indigo-100/80"
    >
      {/* Ambient aurora orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 w-[420px] h-[420px] rounded-full bg-violet-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin pt-section-sm pb-section-md lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] md:grid-cols-[repeat(6,minmax(0,1fr))] lg:grid-cols-[repeat(12,minmax(0,1fr))] gap-gutter-lg lg:gap-12 items-center">
          {/* Left 7 Columns */}
          <div className="col-span-4 md:col-span-6 lg:col-span-7 flex flex-col gap-6 min-w-0">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-indigo-200/80 shadow-sm font-label text-label-sm text-indigo-700 uppercase tracking-wider">
                <Sparkles size={13} className="text-violet-600" aria-hidden="true" />
                <span>Hello, I&apos;m</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-label text-label-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Open to SDE opportunities</span>
              </span>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="flex flex-col gap-3"
            >
              <h1
                id="hero-heading"
                className="font-display text-display-lg-mobile md:text-display-md lg:text-[66px] lg:leading-[70px] lg:tracking-[-1.5px] font-semibold text-slate-900 text-balance"
              >
                Chaudhuri <span className="text-gradient-brand">Parvez Mustakin</span>
              </h1>
              <p className="font-body text-headline-sm md:text-[22px] text-slate-700 font-medium">
                Full Stack Developer (MERN) &amp; Final-Year B.Tech CSE Student
              </p>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.14}
              className="font-body text-body-lg text-slate-600 max-w-prose text-pretty"
            >
              I design and ship full-stack web applications end to end — from RESTful APIs and MongoDB schemas to responsive, animated React interfaces and cloud deployment.
            </motion.p>

            {/* Quick metadata badges from resume */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.18}
              className="flex flex-wrap gap-2.5"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/85 border border-blue-200/80 text-slate-700 font-label text-label-sm shadow-sm">
                <GraduationCap size={14} className="text-blue-600" aria-hidden="true" />
                <span>CGPA 8.93/10 · Brainware University</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/85 border border-violet-200/80 text-slate-700 font-label text-label-sm shadow-sm">
                <MapPin size={14} className="text-violet-600" aria-hidden="true" />
                <span> Kolkata, WEST BENGAL</span>
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.22}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-accent text-white font-body text-label-lg shadow-lg shadow-indigo-600/25 hover:shadow-xl hover:shadow-indigo-600/35 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <ArrowDown size={18} aria-hidden="true" />
                <span>Explore My Work</span>
              </a>

              <a
                href="/resume.pdf"
                download="Chaudhuri-Parvez-Mustakin-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-indigo-200 bg-white/90 text-slate-800 font-body text-label-lg shadow-sm hover:bg-indigo-50/70 hover:border-indigo-300 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <Download size={17} className="text-indigo-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-3 font-body text-label-lg text-indigo-700 hover:text-violet-700 transition-colors rounded-md"
              >
                <span>Contact Me</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </motion.div>

            {/* Social Profiles with Original Platform Logos */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.28}
              className="flex flex-wrap items-center gap-3 pt-4 border-t border-indigo-100"
            >
              <span className="font-label text-label-sm text-slate-500 uppercase tracking-wider">
                Profiles
              </span>
              <a
                href="https://github.com/chaudhuriparvezmustakin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 shadow-sm font-label text-label-sm text-slate-800 hover:border-slate-400 hover:-translate-y-0.5 transition-all"
              >
                <GitHubLogo className="w-4 h-4 text-slate-900" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/chaudhuri-parvez-mustakin-aa572a362"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-blue-200/80 shadow-sm font-label text-label-sm text-slate-800 hover:border-blue-400 hover:-translate-y-0.5 transition-all"
              >
                <LinkedInLogo className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://leetcode.com/u/chaudhuriparvezmustakin/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-amber-200/80 shadow-sm font-label text-label-sm text-slate-800 hover:border-amber-400 hover:-translate-y-0.5 transition-all"
              >
                <LeetCodeLogo className="w-4 h-4" />
                <span>LeetCode</span>
              </a>
            </motion.div>
          </div>

          {/* Right 5 Columns: Elevated Portrait with Floating Original Tech Logos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.2, 0, 0, 1] }}
            className="col-span-4 md:col-span-6 lg:col-span-5 min-w-0 relative"
          >
            <figure className="relative flex flex-col gap-3">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-500/30 via-violet-500/20 to-cyan-400/30 blur-2xl"
              />

              <div className="relative p-[3px] rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 shadow-2xl shadow-indigo-500/20">
                <div className="aspect-[4/5] w-full rounded-[13px] bg-white p-2.5 flex items-center justify-center">
                  <div className="w-full h-full rounded-xl overflow-hidden bg-sky-100">
                    <img
                      src="/images/profile.jpg"
                      alt="Chaudhuri Parvez Mustakin — Full Stack MERN Developer"
                      className="w-full h-full object-cover object-top"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>

              {/* Floating MERN + C++ badge card */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="hidden sm:flex absolute -left-6 bottom-12 items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-indigo-100 shadow-xl shadow-slate-900/10"
              >
                <div className="flex items-center -space-x-1.5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-slate-200 shadow-sm">
                    <ReactLogo className="w-5 h-5" />
                  </span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-slate-200 shadow-sm">
                    <NodeJsLogo className="w-5 h-5" />
                  </span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-slate-200 shadow-sm">
                    <MongoDbLogo className="w-5 h-5" />
                  </span>
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-body text-body-sm font-semibold text-slate-900">
                    MERN Stack
                  </span>
                  <span className="font-label text-[11px] text-slate-500">
                    Full-Stack Builder
                  </span>
                </div>
              </motion.div>

              {/* Floating C++ badge top-right */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="hidden sm:flex absolute -right-4 top-8 items-center gap-2 px-3 py-2 rounded-xl bg-white/95 backdrop-blur-md border border-blue-100 shadow-lg shadow-slate-900/10"
              >
                <CppLogo className="w-5 h-5" />
                <span className="font-label text-label-sm font-semibold text-slate-800">
                  C++ &amp; DSA
                </span>
              </motion.div>

              <figcaption className="relative flex items-center justify-between px-1 font-label text-label-sm text-slate-500">
                <span>Kolkata, West Bengal, India</span>
                <span className="text-indigo-700 font-medium">B.Tech CSE · 2023–2027</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
