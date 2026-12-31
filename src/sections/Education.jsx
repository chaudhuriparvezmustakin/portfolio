import { motion } from 'framer-motion';

const EDUCATION = [
  {
    period: '2023 – Present',
    degree: 'B.Tech in Computer Science & Engineering',
    school: 'Brainware University, Kolkata',
    score: 'CGPA: 8.93 / 10',
    dotClass: 'bg-blue-600 ring-blue-100',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    period: '2023',
    degree: 'Higher Secondary (Class XII), WBCHSE',
    school: 'Karui P.C. High School',
    score: '74.2%',
    dotClass: 'bg-violet-600 ring-violet-100',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    period: '2021',
    degree: 'Secondary (Class X), WBBSE',
    school: 'Karui P.C. High School',
    score: '83.28%',
    dotClass: 'bg-cyan-600 ring-cyan-100',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  },
];

export default function Education() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
      className="lg:col-span-6 flex flex-col gap-8 min-w-0"
    >
      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md text-indigo-600 uppercase tracking-wider">
          Academic Background
        </span>
        <h2
          id="education-heading"
          className="font-headline text-headline-lg-mobile lg:text-headline-lg text-slate-900"
        >
          Education<span className="text-gradient-brand">.</span>
        </h2>
      </div>

      <ol className="relative border-l-2 border-indigo-200/80 pl-6 flex flex-col gap-7">
        {EDUCATION.map((item) => (
          <li key={item.degree} className="relative flex flex-col gap-1.5">
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full ring-4 ${item.dotClass}`}
            />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-label-sm font-medium text-indigo-700 tabular-nums">
                {item.period}
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full border font-label text-[11px] font-semibold tabular-nums ${item.badgeClass}`}
              >
                {item.score}
              </span>
            </div>
            <h3 className="font-body text-title-md font-semibold text-slate-900">
              {item.degree}
            </h3>
            <p className="font-body text-body-sm text-slate-600">{item.school}</p>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}
