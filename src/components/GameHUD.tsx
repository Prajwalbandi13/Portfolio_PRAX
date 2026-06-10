import { useState, useEffect } from 'react';
import { Zap, Cpu, Menu, X } from 'lucide-react';

const NAV = [
  { id: 'hero', label: 'HOME' },
  { id: 'about', label: 'CHAR' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'experience', label: 'QUESTS' },
  { id: 'projects', label: 'MISSIONS' },
  { id: 'achievements', label: 'TROPHIES' },
  { id: 'contact', label: 'COMMS' },
];

const STAGE_MAP: Record<string, string> = {
  hero: 'STAGE 0 — BOOT',
  about: 'STAGE 1 — PROFILE',
  skills: 'STAGE 2 — ARSENAL',
  experience: 'STAGE 3 — QUESTS',
  projects: 'STAGE 4 — MISSIONS',
  achievements: 'STAGE 5 — TROPHIES',
  contact: 'STAGE 6 — COMMS',
};

interface Props {
  activeSection: string;
}

export default function GameHUD({ activeSection }: Props) {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState('00:00');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(`${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`);
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="hud-bar fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-12">
        {/* Left – Player info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="pixel text-[0.45rem] text-cyan-400 tracking-widest">PRAX</span>
          </div>
          <div className="h-3 w-px bg-cyan-500/30" />
          <span className="pixel text-[0.4rem] text-slate-500 tracking-widest hidden sm:block">
            {STAGE_MAP[activeSection] ?? 'STAGE 0'}
          </span>
        </div>

        {/* Center – Stage nav (desktop) */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map(n => (
            <button key={n.id} onClick={() => scrollTo(n.id)}
              className={`px-2.5 py-1 pixel text-[0.38rem] tracking-widest transition-all duration-200 border-b-2 ${
                activeSection === n.id
                  ? 'text-cyan-400 border-cyan-400'
                  : 'text-slate-500 border-transparent hover:text-cyan-400/70 hover:border-cyan-400/30'
              }`}>
              {n.label}
            </button>
          ))}
        </nav>

        {/* Right – HUD stats */}
        <div className="flex items-center gap-3">
          {/* HP bar */}
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="pixel text-[0.38rem] text-emerald-400">HP</span>
            <div className="w-16 h-1.5 bg-slate-800 border border-emerald-500/30">
              <div className="h-full bg-emerald-400 w-[95%]" />
            </div>
          </div>
          {/* Timer */}
          <div className="flex items-center gap-1">
            <Zap className="w-3 h-3 text-yellow-400" />
            <span className="mono text-[0.65rem] text-yellow-400">{time}</span>
          </div>
          {/* Mobile menu */}
          <button className="lg:hidden text-slate-400 hover:text-cyan-400 transition-colors"
            onClick={() => setOpen(v => !v)}>
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-64' : 'max-h-0'}`}>
        <nav className="px-4 py-3 flex flex-col gap-2 bg-[#050a14]/95 border-t border-cyan-500/15">
          {NAV.map(n => (
            <button key={n.id} onClick={() => scrollTo(n.id)}
              className={`text-left pixel text-[0.45rem] tracking-widest py-1.5 transition-colors ${
                activeSection === n.id ? 'text-cyan-400' : 'text-slate-500 hover:text-cyan-400/70'
              }`}>
              {`> ${n.label}`}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
