import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GitHubLogo, LinkedInLogo, LeetCodeLogo } from '../components/BrandIcons.jsx';

const PROFILES = [
  {
    name: 'GitHub',
    subtitle: 'Repositories & Open Source',
    href: 'https://github.com/chaudhuriparvezmustakin',
    Logo: GitHubLogo,
    logoClass: 'w-6 h-6 text-slate-900',
    iconWrap: 'bg-slate-100 border-slate-200',
    cardHover: 'hover:border-slate-400 hover:shadow-slate-200/70',
  },
  {
    name: 'LinkedIn',
    subtitle: 'Professional Network',
    href: 'https://www.linkedin.com/in/chaudhuri-parvez-mustakin-aa572a362',
    Logo: LinkedInLogo,
    logoClass: 'w-6 h-6',
    iconWrap: 'bg-blue-50 border-blue-200',
    cardHover: 'hover:border-blue-300 hover:shadow-blue-200/70',
  },
  {
    name: 'LeetCode',
    subtitle: 'DSA & Problem Solving',
    href: 'https://leetcode.com/u/chaudhuriparvezmustakin/',
    Logo: LeetCodeLogo,
    logoClass: 'w-6 h-6',
    iconWrap: 'bg-amber-50 border-amber-200',
    cardHover: 'hover:border-amber-300 hover:shadow-amber-200/70',
  },
];

export default function CodingProfiles() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: 0.08, ease: [0.2, 0, 0, 1] }}
      className="lg:col-span-6 flex flex-col gap-8 min-w-0"
    >
      <div className="flex flex-col gap-2">
        <span className="font-label text-label-md text-indigo-600 uppercase tracking-wider">
          Coding Profiles
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-slate-900">
          Find me <span className="text-gradient-brand">online.</span>
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        {PROFILES.map(({ name, subtitle, href, Logo, logoClass, iconWrap, cardHover }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${cardHover}`}
          >
            <div className="flex items-center gap-4 min-w-0">
              <span
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border shrink-0 ${iconWrap}`}
              >
                <Logo className={logoClass} />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-body text-title-md font-semibold text-slate-900 truncate">
                  {name}
                </span>
                <span className="font-label text-label-sm text-slate-500 truncate">
                  {subtitle}
                </span>
              </div>
            </div>
            <ArrowUpRight
              size={19}
              className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
