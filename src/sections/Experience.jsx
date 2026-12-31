import { motion } from 'framer-motion';
import { Briefcase, Cpu, Calendar, CheckCircle2 } from 'lucide-react';

const EXPERIENCES = [
  {
    role: 'Industrial Training – Full Stack Web Development',
    org: 'IBM',
    period: 'July 2026 – August 2026',
    icon: Briefcase,
    iconClass: 'bg-blue-50 text-blue-600 border-blue-200',
    cardHover: 'hover:shadow-blue-500/10 hover:border-blue-200',
    bullets: [
      'Completed an intensive 3-week program covering frontend and backend development, REST APIs, database integration, and full-stack application architecture.',
      'Applied MERN stack concepts and software development best practices through hands-on, project-based assignments.',
    ],
  },
  {
    role: 'Drone Development Intern',
    org: 'Agnirath Aerospace and Defence Research Pvt. Ltd.',
    period: 'May 2025 – July 2025',
    icon: Cpu,
    iconClass: 'bg-violet-50 text-violet-600 border-violet-200',
    cardHover: 'hover:shadow-violet-500/10 hover:border-violet-200',
    bullets: [
      'Assembled, tested, and integrated UAV components and basic drone systems in a hands-on engineering environment.',
      'Gained exposure to hardware-software integration, troubleshooting, and teamwork on technical projects.',
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-mesh-glory py-section-md lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12"
        >
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-indigo-600 uppercase tracking-wider">
              Internships &amp; Training
            </span>
            <h2
              id="experience-heading"
              className="font-headline text-headline-lg-mobile lg:text-display-md text-slate-900"
            >
              Hands-on <span className="text-gradient-brand">Experience.</span>
            </h2>
          </div>
          <span className="font-label text-label-sm text-slate-500">
            Industry Training &amp; Engineering Internships
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <motion.article
                key={exp.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.2, 0, 0, 1] }}
                className={`rounded-3xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-[0_8px_32px_rgba(15,23,42,0.05)] hover:shadow-[0_18px_42px_rgba(79,70,229,0.1)] hover:-translate-y-1 transition-all duration-200 flex flex-col p-6 md:p-8 gap-5 ${exp.cardHover}`}
              >
                <div className="flex items-start gap-4 min-w-0">
                  <span
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl border shadow-sm shrink-0 ${exp.iconClass}`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1 min-w-0">
                    <h3 className="font-headline text-[23px] leading-snug font-semibold text-slate-900">
                      {exp.role}
                    </h3>
                    <p className="font-body text-body-md font-medium text-indigo-700">
                      {exp.org}
                    </p>
                  </div>
                </div>

                <div className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50/80 border border-indigo-100 font-label text-label-sm text-indigo-700 tabular-nums">
                  <Calendar size={13} aria-hidden="true" />
                  <span>{exp.period}</span>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-body-sm text-slate-600 leading-relaxed"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-indigo-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
