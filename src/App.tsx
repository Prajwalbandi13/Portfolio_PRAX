import { useState, useEffect } from 'react';
import GameHUD from './components/GameHUD';
import Robot from './components/Robot';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

const SECTIONS = ['hero', 'about', 'skills', 'experience', 'projects', 'achievements', 'contact'];

type RobotState = 'idle' | 'walk' | 'talk' | 'celebrate';

const ROBOT_CONFIG: Record<string, { state: RobotState; side: 'left' | 'right'; xPercent: number }> = {
  hero:         { state: 'talk',      side: 'right', xPercent: 82 },
  about:        { state: 'idle',      side: 'left',  xPercent: 4  },
  skills:       { state: 'celebrate', side: 'right', xPercent: 80 },
  experience:   { state: 'talk',      side: 'left',  xPercent: 4  },
  projects:     { state: 'celebrate', side: 'right', xPercent: 78 },
  achievements: { state: 'celebrate', side: 'left',  xPercent: 4  },
  contact:      { state: 'talk',      side: 'right', xPercent: 76 },
};

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [robotMoving, setRobotMoving] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting && SECTIONS.includes(e.target.id)) {
            setActiveSection(prev => {
              if (prev !== e.target.id) {
                setRobotMoving(true);
                setTimeout(() => setRobotMoving(false), 800);
              }
              return e.target.id;
            });
          }
        });
      },
      { threshold: 0.35 }
    );
    SECTIONS.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const cfg = ROBOT_CONFIG[activeSection] ?? ROBOT_CONFIG.hero;
  const robotState: RobotState = robotMoving ? 'walk' : cfg.state;

  return (
    <div className="relative min-h-screen bg-[#050a14] text-slate-100 pixel-grid scanlines">
      <GameHUD activeSection={activeSection} />

      <main className="pt-12">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      <Footer />

      {/* Persistent robot guide */}
      <Robot
        state={robotState}
        dialogue={activeSection}
        side={cfg.side}
        xPercent={cfg.xPercent}
      />
    </div>
  );
}
