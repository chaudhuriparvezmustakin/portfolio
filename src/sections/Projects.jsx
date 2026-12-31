import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Sparkles, Compass, Globe } from 'lucide-react';
import {
  GitHubLogo,
  ReactLogo,
  NodeJsLogo,
  ExpressLogo,
  MongoDbLogo,
  FirebaseLogo,
  RazorpayLogo,
  FramerMotionLogo,
  RenderLogo,
  TailwindLogo,
} from '../components/BrandIcons.jsx';

const PROJECTS = [
  {
    id: 'project-01',
    number: 'PROJECT 01',
    badge: 'Full-Stack · Live',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    glowClass: 'from-blue-500/25 via-violet-500/18 to-cyan-400/25',
    frameGradient: 'from-blue-500 via-violet-500 to-cyan-400',
    accentText: 'text-blue-600',
    urlLabel: 'aiinterviwerer-client.onrender.com',
    icon: Sparkles,
    title: 'AI-Powered Smart Interview Preparation Platform',
    description:
      'A full-stack AI interview platform that parses uploaded resumes, generates personalized technical and HR interview questions, evaluates answers with intelligent feedback, and manages access through a Razorpay credit model.',
    highlights: [
      'Resume parsing & personalized technical / HR question generation',
      'Firebase Google Authentication & RESTful Express APIs',
      'Razorpay payment gateway for credit-based session access',
      'Deployed on Render with persistent MongoDB storage',
    ],
    tags: [
      { name: 'React.js', Logo: ReactLogo },
      { name: 'Node.js', Logo: NodeJsLogo },
      { name: 'Express.js', Logo: ExpressLogo },
      { name: 'MongoDB', Logo: MongoDbLogo },
      { name: 'Firebase Auth', Logo: FirebaseLogo },
      { name: 'Razorpay', Logo: RazorpayLogo },
      { name: 'Framer Motion', Logo: FramerMotionLogo },
      { name: 'Render', Logo: RenderLogo },
    ],
    previews: [
      {
        key: 'capabilities',
        label: 'AI Capabilities',
        src: '/images/project1.png',
        alt: 'AI-Powered Smart Interview Preparation Platform — SmartAdvance AI Capabilities',
      },
      {
        key: 'modes',
        label: 'Interview Modes',
        src: '/images/project1-modes.png',
        alt: 'AI-Powered Smart Interview Preparation Platform — Multi Interview Modes',
      },
    ],
    githubUrl: 'https://github.com/chaudhuriparvezmustakin/AIINTERVIWERER',
    demoUrl: 'https://aiinterviwerer-client.onrender.com',
    reversed: false,
  },
  {
    id: 'project-02',
    number: 'PROJECT 02',
    badge: 'UI Demo · Travel AI',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    glowClass: 'from-emerald-500/25 via-teal-400/18 to-amber-300/25',
    frameGradient: 'from-emerald-500 via-teal-500 to-amber-400',
    accentText: 'text-emerald-600',
    urlLabel: 'journyx-editorial-planner.demo',
    icon: Compass,
    title: 'Journyx – AI Editorial Trip Planner',
    description:
      'An editorial-style AI travel planner designed to compose thoughtful, unhurried day-by-day itineraries — complete with neighborhood pacing, interactive trip dashboard, timeline view, and journey management.',
    highlights: [
      'Editorial landing experience with curated sample journeys',
      'Personal traveler dashboard tracking upcoming trips & drafts',
      'Structured day-by-day itinerary with stops, pace & budget summary',
    ],
    tags: [
      { name: 'React.js', Logo: ReactLogo },
      { name: 'Tailwind CSS', Logo: TailwindLogo },
      { name: 'Node.js', Logo: NodeJsLogo },
      { name: 'Express.js', Logo: ExpressLogo },
      { name: 'MongoDB', Logo: MongoDbLogo },
    ],
    previews: [
      {
        key: 'landing',
        label: 'Landing Page',
        src: '/images/project2.png',
        alt: 'Journyx AI Editorial Trip Planner — Landing Page demo',
      },
      {
        key: 'dashboard',
        label: 'Dashboard',
        src: '/images/project2-dashboard.png',
        alt: 'Journyx AI Editorial Trip Planner — User Dashboard demo',
      },
      {
        key: 'itinerary',
        label: 'Itinerary',
        src: '/images/project2-itinerary.png',
        alt: 'Journyx AI Editorial Trip Planner — Generated Itinerary demo',
      },
    ],
    githubUrl: 'https://github.com/chaudhuriparvezmustakin',
    demoUrl: null,
    reversed: true,
  },
];

function ProjectCard({ project, index }) {
  const [activeTab, setActiveTab] = useState(0);
  const currentPreview = project.previews[activeTab];
  const BadgeIcon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.2, 0, 0, 1] }}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl bg-white border border-slate-200/80 p-6 md:p-8 lg:p-10 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 transition-shadow duration-300"
    >
      {/* Preview Side (7 cols) with sleek browser window frame */}
      <div
        className={`lg:col-span-7 flex flex-col gap-4 min-w-0 ${
          project.reversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="relative">
          <div
            aria-hidden="true"
            className={`absolute -inset-2 rounded-3xl bg-gradient-to-tr ${project.glowClass} blur-xl opacity-80`}
          />
          <div
            className={`relative p-[2px] rounded-2xl bg-gradient-to-br ${project.frameGradient} shadow-xl`}
          >
            <div className="rounded-[14px] overflow-hidden bg-slate-900">
              {/* Browser Window Header Bar */}
              <div className="flex items-center gap-3 px-4 py-2.5 bg-slate-900/95 border-b border-slate-800">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-slate-800 text-slate-300 font-label text-[11px] truncate max-w-full">
                    <Globe size={11} className="text-slate-400 shrink-0" aria-hidden="true" />
                    <span className="truncate">{project.urlLabel}</span>
                  </span>
                </div>
              </div>

              <div className="aspect-[16/10] w-full bg-white overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentPreview.key}
                    src={currentPreview.src}
                    alt={currentPreview.alt}
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive preview tab switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div
            role="tablist"
            aria-label={`${project.title} preview views`}
            className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100/90 border border-slate-200/80"
          >
            {project.previews.map((preview, tabIdx) => {
              const isActive = tabIdx === activeTab;
              return (
                <button
                  key={preview.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tabIdx)}
                  className={`px-3 py-1.5 rounded-lg font-label text-label-sm transition-all duration-150 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {preview.label}
                </button>
              );
            })}
          </div>
          <span className="font-label text-[11px] text-slate-400 uppercase tracking-wider">
            Switch View
          </span>
        </div>
      </div>

      {/* Details Side (5 cols) */}
      <div
        className={`lg:col-span-5 flex flex-col gap-5 min-w-0 ${
          project.reversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`font-label text-label-sm font-semibold tabular-nums ${project.accentText}`}
          >
            {project.number}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-label text-[11px] ${project.badgeClass}`}
          >
            <BadgeIcon size={12} aria-hidden="true" />
            <span>{project.badge}</span>
          </span>
        </div>

        <h3 className="font-headline text-headline-lg-mobile lg:text-[32px] lg:leading-[38px] font-semibold text-slate-900 text-balance">
          {project.title}
        </h3>

        <p className="font-body text-body-md text-slate-600 text-pretty leading-relaxed">
          {project.description}
        </p>

        <ul className="flex flex-col gap-2">
          {project.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-body-sm text-slate-700">
              <CheckCircle2
                size={16}
                className={`${project.accentText} shrink-0 mt-0.5`}
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags with real brand logos */}
        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map(({ name, Logo }) => (
            <span
              key={name}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 text-slate-800 border border-slate-200/80 font-label text-[12px]"
            >
              <Logo className="w-3.5 h-3.5 shrink-0" />
              <span>{name}</span>
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-body text-label-lg hover:bg-slate-50 hover:border-slate-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <GitHubLogo className="w-4 h-4 text-slate-900" />
            <span>GitHub</span>
          </a>

          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-accent text-white font-body text-label-lg shadow-md shadow-indigo-600/20 hover:shadow-lg hover:shadow-indigo-600/30 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-body text-label-lg">
              <span>Interactive UI Demo Above</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-mesh-soft border-t border-indigo-100/80 py-section-md lg:py-section-lg"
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
              Featured Projects
            </span>
            <h2
              id="projects-heading"
              className="font-headline text-headline-lg-mobile lg:text-display-md text-slate-900"
            >
              Things I&apos;ve <span className="text-gradient-brand">Built.</span>
            </h2>
          </div>
          <span className="font-label text-label-sm text-slate-500">
            MERN Stack · AI Integrations · Interactive Demos
          </span>
        </motion.div>

        <div className="flex flex-col gap-10">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
