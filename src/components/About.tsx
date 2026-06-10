import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const STATS = [
  { label: 'STR', value: 92, desc: 'Problem Solving', color: 'stat-bar-hp' },
  { label: 'INT', value: 96, desc: 'AI / ML Mastery', color: 'stat-bar-skill' },
  { label: 'DEX', value: 88, desc: 'Full-Stack Dev', color: 'stat-bar-exp' },
  { label: 'WIS', value: 90, desc: 'Architecture', color: 'stat-bar-skill' },
  { label: 'CHA', value: 85, desc: 'Team Leadership', color: 'stat-bar-hp' },
];

function StatBar({ label, value, desc, color, isVisible }: typeof STATS[0] & { isVisible: boolean }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="pixel text-[0.45rem] text-cyan-400 w-7">{label}</span>
          <span className="text-xs text-slate-400">{desc}</span>
        </div>
        <span className="mono text-xs text-cyan-300">{value}/100</span>
      </div>
      <div className="stat-bar-track">
        <div className={`stat-bar-fill ${color}`} style={{ width: isVisible ? `${value}%` : '0%' }} />
      </div>
    </div>
  );
}

export default function About() {
  const { ref, isVisible } = useIntersectionObserver(0.1);

  return (
    <section id="about" ref={ref as React.RefObject<HTMLElement>}
      className={`py-24 px-6 section-hidden ${isVisible ? 'section-visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="stage-label block mb-3 tracking-[0.2em]">◈ STAGE 1 — PLAYER PROFILE ◈</p>
          <h2 className="pixel text-xl sm:text-2xl text-white">CHARACTER SHEET</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left – Character card */}
          <div className="space-y-5">
            {/* Profile card */}
            <div className="game-card game-card-corner p-6">
              <div className="flex items-start gap-5 mb-5">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 border-2 border-cyan-500 bg-[#061018] flex items-center justify-center relative">
                    <span className="pixel text-xl text-cyan-400">PB</span>
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-[#050a14]" />
                  </div>
                </div>
                <div>
                  <h3 className="pixel text-[0.65rem] text-white mb-1">PRAJWAL BANDIWADDAR</h3>
                  <p className="pixel text-[0.45rem] text-cyan-400 mb-2">SDE INTERN — AI / FULL-STACK</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="game-tag">AI SPECIALIST</span>
                    <span className="game-tag">FULL-STACK</span>
                    <span className="game-tag">HACKATHON WINNER</span>
                  </div>
                </div>
              </div>

              {/* HP / EXP bars */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="pixel text-[0.4rem] text-emerald-400">HP</span>
                    <span className="pixel text-[0.4rem] text-emerald-400">950/1000</span>
                  </div>
                  <div className="stat-bar-track">
                    <div className="stat-bar-fill stat-bar-hp" style={{ width: isVisible ? '95%' : '0%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="pixel text-[0.4rem] text-purple-400">EXP</span>
                    <span className="pixel text-[0.4rem] text-purple-400">4YR JOURNEY</span>
                  </div>
                  <div className="stat-bar-track">
                    <div className="stat-bar-fill stat-bar-exp" style={{ width: isVisible ? '78%' : '0%' }} />
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="pixel-divider my-4" />

              {/* Info */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { k: 'LOCATION', v: 'Bangalore, IN' },
                  { k: 'CLASS', v: 'CS + Business' },
                  { k: 'GUILD', v: 'Aurigo Software' },
                  { k: 'RANK', v: 'SDE Intern' },
                ].map(item => (
                  <div key={item.k} className="bg-[#061018] border border-cyan-500/15 p-2">
                    <div className="pixel text-[0.35rem] text-slate-500 mb-0.5">{item.k}</div>
                    <div className="mono text-xs text-slate-200">{item.v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="game-card p-4">
              <p className="pixel text-[0.4rem] text-slate-500 mb-3 tracking-widest">EQUIPPED TITLES</p>
              <div className="flex flex-wrap gap-2">
                {['AI Builder', 'Agentic Dev', 'React Master', 'Python Ninja', 'Hackathon Champ', 'ML Engineer'].map(b => (
                  <span key={b} className="game-tag">{b}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right – Stats */}
          <div className="space-y-5">
            <div className="game-card game-card-corner p-6">
              <p className="pixel text-[0.45rem] text-slate-400 tracking-widest mb-5">◎ BASE STATS</p>
              <div className="space-y-5">
                {STATS.map(s => (
                  <StatBar key={s.label} {...s} isVisible={isVisible} />
                ))}
              </div>
            </div>

            {/* Bio */}
            <div className="game-card p-5">
              <p className="pixel text-[0.4rem] text-slate-500 mb-3 tracking-widest">◎ LORE / BACKSTORY</p>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                A motivated and adaptable developer with a strong foundation in software engineering, AI/ML, and Agentic AI. Experienced in building impactful projects that blend innovation with real-world problem solving.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Currently enrolled in the{' '}
                <span className="text-cyan-400 font-semibold">B.E. Computer Science & Business Systems</span>{' '}
                program at JSSSTU Mysore (2022–2026) while actively questing as an{' '}
                <span className="text-cyan-400 font-semibold">SDE Intern at Aurigo Software</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
