import { useEffect, useState } from 'react';
import { Zap, ChevronDown } from 'lucide-react';

const LINES = [
  '> INITIALIZING PRAJWAL.EXE...',
  '> LOADING SKILL MODULES... OK',
  '> AI ENGINE: ONLINE',
  '> FULL STACK: READY',
  '> AGENTIC AI: ACTIVATED',
  '> ALL SYSTEMS GO.',
];

function BootSequence({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (shown.length < LINES.length) {
      const t = setTimeout(() => setShown(s => [...s, LINES[s.length]]), 320);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => { setDone(true); onDone(); }, 600);
      return () => clearTimeout(t);
    }
  }, [shown, onDone]);

  return (
    <div className={`terminal p-4 w-full max-w-md mx-auto transition-opacity duration-500 ${done ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      style={{ position: done ? 'absolute' : 'relative', top: done ? '-9999px' : 'auto' }}>
      {shown.map((l, i) => (
        <div key={i} className="terminal-line">{l}</div>
      ))}
      {shown.length < LINES.length && <div className="terminal-line cursor" />}
    </div>
  );
}

interface FloatingPixel { x: number; y: number; size: number; dur: number; delay: number; }

export default function Hero() {
  const [booted, setBooted] = useState(false);
  const [pixels] = useState<FloatingPixel[]>(() =>
    Array.from({ length: 30 }, () => ({
      x: Math.random() * 100, y: Math.random() * 100,
      size: Math.floor(Math.random() * 4) + 2,
      dur: Math.random() * 5 + 4,
      delay: Math.random() * 4,
    }))
  );

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pixel-grid">
      {/* Floating pixels */}
      {pixels.map((p, i) => (
        <div key={i} className="absolute bg-cyan-400 pointer-events-none opacity-20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size,
            animation: `pixelFloat ${p.dur}s ${p.delay}s ease-in-out infinite` }} />
      ))}

      {/* Corner decorations */}
      <div className="absolute top-16 left-6 pixel text-[0.4rem] text-cyan-500/40 tracking-widest">P1 START</div>
      <div className="absolute top-16 right-6 pixel text-[0.4rem] text-cyan-500/40 tracking-widest">©2026</div>
      <div className="absolute bottom-24 left-6 pixel text-[0.4rem] text-slate-600">X:0000 Y:0000</div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {!booted ? (
          <div className="animate-fade-in">
            <p className="pixel text-[0.5rem] text-cyan-500 tracking-widest mb-6">SYSTEM BOOT SEQUENCE</p>
            <BootSequence onDone={() => setBooted(true)} />
          </div>
        ) : (
          <div>
            {/* Stage label */}
            <p className="stage-label mb-4 block tracking-[0.25em]">◈ STAGE 0 — ORIGIN ◈</p>

            {/* Title */}
            <h1 className="pixel text-2xl sm:text-3xl md:text-4xl text-white mb-2 leading-tight glitch">
              PRAJWAL
            </h1>
            <h1 className="pixel text-2xl sm:text-3xl md:text-4xl mb-6 leading-tight" style={{
              background: 'linear-gradient(135deg, #00e5ff, #39d353)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              BANDIWADDAR
            </h1>

            {/* Class & level */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {[
                { label: 'CLASS', value: 'SOFTWARE ENGINEER' },
                { label: 'SPEC', value: 'AI / ML' },
                { label: 'RANK', value: 'INTERN' },
                { label: 'STATUS', value: 'ACTIVE' },
              ].map(item => (
                <div key={item.label} className="game-card px-4 py-2 text-center min-w-[90px]">
                  <div className="pixel text-[0.38rem] text-slate-500 mb-1">{item.label}</div>
                  <div className="pixel text-[0.5rem] text-cyan-400">{item.value}</div>
                </div>
              ))}
            </div>

            {/* Bio */}
            <p className="text-slate-300 text-base max-w-xl mx-auto leading-relaxed mb-8">
              Motivated developer building AI-powered, data-driven solutions.
              Currently on an{' '}
              <span className="neon-text font-semibold">active quest</span>{' '}
              as SDE Intern @ Aurigo Software Technologies.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <button className="btn-game flex items-center gap-2"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                <Zap className="w-3.5 h-3.5" /> VIEW MISSIONS
              </button>
              <button className="btn-game-outline"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                OPEN COMMS
              </button>
            </div>

            {/* Stats preview */}
            <div className="flex flex-wrap justify-center gap-6 text-center">
              {[
                { v: '3', l: 'HACK WINS' },
                { v: '3+', l: 'AI BUILDS' },
                { v: '1+', l: 'YRS EXP' },
                { v: '∞', l: 'LEARNING' },
              ].map(s => (
                <div key={s.l}>
                  <div className="pixel text-lg text-cyan-400 neon-text">{s.v}</div>
                  <div className="pixel text-[0.35rem] text-slate-500 mt-1 tracking-widest">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      {booted && (
        <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 hover:text-cyan-400 transition-colors">
          <span className="pixel text-[0.35rem] tracking-widest">SCROLL DOWN</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      )}
    </section>
  );
}
