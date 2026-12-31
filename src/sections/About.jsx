import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, Code2 } from 'lucide-react';

const HIGHLIGHTS = [
  {
    label: 'University',
    value: 'Brainware University, Kolkata',
    icon: GraduationCap,
    badgeClass: 'bg-blue-50 text-blue-600 border-blue-100',
  },
  {
    label: 'Academic Score',
    value: '8.93 / 10 CGPA (2023 – Present)',
    icon: Award,
    badgeClass: 'bg-violet-50 text-violet-600 border-violet-100',
  },
  {
    label: 'Focus Area',
    value: 'MERN Stack & AI Integrations',
    icon: Code2,
    badgeClass: 'bg-cyan-50 text-cyan-600 border-cyan-100',
  },

];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-mesh-soft border-b border-indigo-100/80 py-section-md lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-5 flex flex-col gap-6 min-w-0"
          >
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-indigo-600 uppercase tracking-wider">
                About Me
              </span>
              <h2
                id="about-heading"
                className="font-headline text-headline-lg-mobile lg:text-display-md text-slate-900 text-balance"
              >
                Building products <span className="text-gradient-brand">end to end.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-200"
                  >
                    <span
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border shrink-0 ${item.badgeClass}`}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-[11px] text-slate-500 uppercase tracking-wider">
                        {item.label}
                      </span>
                      <span className="font-body text-body-sm font-medium text-slate-900 truncate">
                        {item.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column (7 cols): Exact Resume Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="rounded-3xl bg-white/90 backdrop-blur-sm border border-indigo-100/90 p-6 md:p-9 shadow-[0_12px_40px_rgba(79,70,229,0.06)] flex flex-col gap-5">
              <p className="font-body text-[19px] leading-relaxed text-slate-900 font-medium text-pretty">
                Final-year Computer Science &amp; Engineering student and MERN stack developer who designs and ships full-stack web applications end to end, from RESTful APIs and database design to responsive React interfaces and cloud deployment.
              </p>
              <p className="font-body text-body-md text-slate-600 text-pretty leading-relaxed">
                Built and deployed an AI-powered interview preparation platform featuring AI API integration, Firebase Google Authentication, and a Razorpay payment system. My stack bridges clean frontend engineering with React.js, Tailwind CSS, and Framer Motion alongside scalable Node.js, Express.js, and MongoDB backends.
              </p>
              <p className="font-body text-body-md text-slate-600 text-pretty leading-relaxed">
                Completed IBM industrial training in Full Stack Web Development and a hands-on Drone Development internship at Agnirath Aerospace and Defence Research Pvt. Ltd., gaining strong problem-solving and hardware-software integration experience.
              </p>
              <p className="font-body text-body-md text-indigo-800 font-medium bg-indigo-50/70 border border-indigo-100 rounded-xl px-4 py-3 text-pretty">
                Currently seeking an entry-level Software Developer role to build scalable, user-focused products.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
