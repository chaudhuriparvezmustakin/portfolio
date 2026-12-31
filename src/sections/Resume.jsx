import { motion } from 'framer-motion';
import { FileText, Download, Sparkles } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-heading" className="py-section-md">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
          className="relative overflow-hidden rounded-3xl bg-gradient-brand p-8 md:p-12 shadow-2xl shadow-indigo-900/20"
        >
          {/* Decorative gradient glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-violet-500/25 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-3 min-w-0">
              <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-cyan-200 font-label text-label-sm uppercase tracking-wider">
                <Sparkles size={13} aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </span>
              <h2
                id="resume-heading"
                className="font-headline text-headline-lg-mobile lg:text-[42px] lg:leading-[48px] font-semibold text-white text-balance"
              >
                Want to know more about my journey?
              </h2>
              <p className="font-body text-body-md text-indigo-100/90 max-w-prose">
                Download my latest resume covering my MERN stack projects, IBM full-stack industrial training, drone engineering internship, and B.Tech CSE academics (CGPA 8.93/10).
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="/resume.pdf"
                download="Chaudhuri-Parvez-Mustakin-Resume.pdf"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-slate-900 font-body text-label-lg font-semibold shadow-lg hover:bg-cyan-50 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FileText size={18} className="text-indigo-600" aria-hidden="true" />
                <span>Download My Resume</span>
                <Download size={16} className="text-slate-500" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
