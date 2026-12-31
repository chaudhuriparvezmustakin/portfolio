import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Experience from './sections/Experience.jsx';
import Education from './sections/Education.jsx';
import CodingProfiles from './sections/CodingProfiles.jsx';
import Resume from './sections/Resume.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#f8faff] text-slate-900">
        <Navbar />

        <main className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />

          <section
            id="education"
            aria-labelledby="education-heading"
            className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-section-md lg:py-section-lg border-t border-indigo-100/80"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <Education />
              <CodingProfiles />
            </div>
          </section>

          <Resume />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
