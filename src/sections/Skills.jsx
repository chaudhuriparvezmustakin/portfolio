import { motion } from 'framer-motion';
import { Code2, Globe, Server, Database, Wrench } from 'lucide-react';
import {
  JavaScriptLogo,
  CppLogo,
  PythonLogo,
  CLogo,
  ReactLogo,
  Html5Logo,
  Css3Logo,
  TailwindLogo,
  FramerMotionLogo,
  ResponsiveLogo,
  NodeJsLogo,
  ExpressLogo,
  ApiLogo,
  AuthLogo,
  MongoDbLogo,
  MySqlLogo,
  DbmsLogo,
  GitLogo,
  GitHubLogo,
  FirebaseLogo,
  RazorpayLogo,
  RenderLogo,
  VsCodeLogo,
  PostmanLogo,
} from '../components/BrandIcons.jsx';

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    subtitle: 'Core programming & DSA',
    icon: Code2,
    iconWrap: 'bg-rose-50 text-rose-600 border-rose-100',
    glowHover: 'hover:shadow-rose-500/10 hover:border-rose-200/80',
    items: [
      { name: 'JavaScript', Logo: JavaScriptLogo },
      { name: 'C++', Logo: CppLogo },
      { name: 'Python', Logo: PythonLogo },
      { name: 'C', Logo: CLogo },
    ],
  },
  {
    title: 'Frontend',
    subtitle: 'Interactive & responsive UI',
    icon: Globe,
    iconWrap: 'bg-blue-50 text-blue-600 border-blue-100',
    glowHover: 'hover:shadow-blue-500/10 hover:border-blue-200/80',
    items: [
      { name: 'React.js', Logo: ReactLogo },
      { name: 'HTML5', Logo: Html5Logo },
      { name: 'CSS3', Logo: Css3Logo },
      { name: 'Tailwind CSS', Logo: TailwindLogo },
      { name: 'Framer Motion', Logo: FramerMotionLogo },
      { name: 'Responsive Design', Logo: ResponsiveLogo },
    ],
  },
  {
    title: 'Backend',
    subtitle: 'APIs, servers & security',
    icon: Server,
    iconWrap: 'bg-violet-50 text-violet-600 border-violet-100',
    glowHover: 'hover:shadow-violet-500/10 hover:border-violet-200/80',
    items: [
      { name: 'Node.js', Logo: NodeJsLogo },
      { name: 'Express.js', Logo: ExpressLogo },
      { name: 'REST APIs', Logo: ApiLogo },
      { name: 'Auth & Security', Logo: AuthLogo },
    ],
  },
  {
    title: 'Databases',
    subtitle: 'Persistence & data modeling',
    icon: Database,
    iconWrap: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    glowHover: 'hover:shadow-emerald-500/10 hover:border-emerald-200/80',
    items: [
      { name: 'MongoDB', Logo: MongoDbLogo },
      { name: 'MySQL', Logo: MySqlLogo },
      { name: 'DBMS', Logo: DbmsLogo },
    ],
  },
  {
    title: 'Tools & Platforms',
    subtitle: 'Shipping, auth & payments',
    icon: Wrench,
    iconWrap: 'bg-amber-50 text-amber-600 border-amber-100',
    glowHover: 'hover:shadow-amber-500/10 hover:border-amber-200/80',
    items: [
      { name: 'Git', Logo: GitLogo },
      { name: 'GitHub', Logo: GitHubLogo },
      { name: 'Firebase Auth', Logo: FirebaseLogo },
      { name: 'Razorpay', Logo: RazorpayLogo },
      { name: 'Render', Logo: RenderLogo },
      { name: 'VS Code', Logo: VsCodeLogo },
      { name: 'Postman', Logo: PostmanLogo },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-mesh-soft py-section-md lg:py-section-lg"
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
              Technical Skills
            </span>
            <h2
              id="skills-heading"
              className="font-headline text-headline-lg-mobile lg:text-display-md text-slate-900"
            >
              Languages, Frameworks &amp; <span className="text-gradient-brand">Tools.</span>
            </h2>
          </div>
          <p className="font-body text-body-sm text-slate-600 max-w-sm">
            Official technologies and platforms used across my full-stack applications and problem-solving.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const HeaderIcon = category.icon;
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.2, 0, 0, 1] }}
                className={`${spanClass} group rounded-3xl bg-white/90 backdrop-blur-sm border border-slate-200/75 p-6 md:p-7 shadow-[0_6px_28px_rgba(15,23,42,0.04)] hover:shadow-[0_18px_40px_rgba(79,70,229,0.08)] hover:-translate-y-1 transition-all duration-250 flex flex-col gap-5 ${category.glowHover}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-headline text-[24px] leading-tight font-semibold text-slate-900">
                      {category.title}
                    </h3>
                    <span className="font-label text-[11px] text-slate-500">
                      {category.subtitle}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl border shadow-sm shrink-0 ${category.iconWrap}`}
                  >
                    <HeaderIcon size={19} aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {category.items.map(({ name, Logo }) => (
                    <div
                      key={name}
                      className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-50/90 border border-slate-200/70 hover:bg-white hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-500/5 hover:-translate-y-0.5 transition-all duration-150"
                    >
                      <Logo className="w-[18px] h-[18px] shrink-0 text-slate-900" />
                      <span className="font-body text-body-sm font-medium text-slate-800 whitespace-nowrap">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
