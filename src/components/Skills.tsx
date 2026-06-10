import { useEffect, useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const SKILL_TREE = [
  {
    category: 'LANGUAGES', tier: 'S-TIER',
    skills: [
      { name: 'Python', level: 92, rarity: 'LEGENDARY' },
      { name: 'JavaScript', level: 88, rarity: 'EPIC' },
      { name: 'SQL', level: 86, rarity: 'EPIC' },
      { name: 'C++', level: 82, rarity: 'RARE' },
      { name: 'C', level: 76, rarity: 'UNCOMMON' },
    ],
  },
  {
    category: 'FRAMEWORKS & AI', tier: 'S-TIER',
    skills: [
      { name: 'React.js / Next.js', level: 90, rarity: 'LEGENDARY' },
      { name: 'FastAPI / Flask', level: 88, rarity: 'EPIC' },
      { name: 'Tailwind CSS', level: 93, rarity: 'LEGENDARY' },
      { name: 'LangChain', level: 83, rarity: 'RARE' },
      { name: 'Scikit-Learn', level: 85, rarity: 'EPIC' },
    ],
  },
  {
    category: 'DATABASES', tier: 'A-TIER',
    skills: [
      { name: 'MySQL', level: 88, rarity: 'EPIC' },
      { name: 'Firebase', level: 87, rarity: 'EPIC' },
      { name: 'PostgreSQL', level: 84, rarity: 'RARE' },
      { name: 'MongoDB', level: 78, rarity: 'UNCOMMON' },
    ],
  },
  {
    category: 'CLOUD & INFRA', tier: 'A-TIER',
    skills: [
      { name: 'Vercel', level: 90, rarity: 'EPIC' },
      { name: 'Google Cloud', level: 78, rarity: 'RARE' },
      { name: 'AWS', level: 70, rarity: 'UNCOMMON' },
    ],
  },
];

const RARITY_COLOR: Record<string, string> = {
  LEGENDARY: 'text-yellow-400',
  EPIC: 'text-purple-400',
  RARE: 'text-cyan-400',
  UNCOMMON: 'text-emerald-400',
};

function SkillRow({ name, level, rarity, isVisible }: { name: string; level: number; rarity: string; isVisible: boolean }) {
  const fillRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!fillRef.current) return;
    fillRef.current.style.width = isVisible ? `${level}%` : '0%';
  }, [isVisible, level]);

  return (
    <div className="flex items-center gap-3 py-2 border-b border-cyan-500/8 last:border-0">
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-slate-200 font-medium">{name}</span>
          <span className={`pixel text-[0.38rem] ${RARITY_COLOR[rarity] ?? 'text-slate-400'}`}>{rarity}</span>
        </div>
        <div className="stat-bar-track">
          <div ref={fillRef} className="stat-bar-fill stat-bar-skill" />
        </div>
      </div>
      <div className="pixel text-[0.45rem] text-cyan-300 w-10 text-right">{level}</div>
    </div>
  );
}

export default function Skills() {
  const { ref, isVisible } = useIntersectionObserver(0.08);

  return (
    <section id="skills" ref={ref as React.RefObject<HTMLElement>}
      className={`py-24 px-6 section-hidden ${isVisible ? 'section-visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="stage-label block mb-3 tracking-[0.2em]">◈ STAGE 2 — SKILL MATRIX ◈</p>
          <h2 className="pixel text-xl sm:text-2xl text-white">ARSENAL / LOADOUT</h2>
        </div>

        {/* Rarity legend */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {Object.entries(RARITY_COLOR).map(([r, c]) => (
            <div key={r} className="flex items-center gap-1.5">
              <div className={`w-2 h-2 ${r === 'LEGENDARY' ? 'bg-yellow-400' : r === 'EPIC' ? 'bg-purple-400' : r === 'RARE' ? 'bg-cyan-400' : 'bg-emerald-400'}`} />
              <span className={`pixel text-[0.38rem] ${c}`}>{r}</span>
            </div>
          ))}
        </div>

        {/* Skill tree grid */}
        <div className={`grid sm:grid-cols-2 gap-6 mb-10 stagger-parent ${isVisible ? 'section-visible' : ''}`}>
          {SKILL_TREE.map(cat => (
            <div key={cat.category} className="stagger-child game-card game-card-corner p-5">
              {/* Card header */}
              <div className="flex items-center justify-between mb-4">
                <p className="pixel text-[0.45rem] text-cyan-400 tracking-widest">{cat.category}</p>
                <span className="pixel text-[0.35rem] text-yellow-400 border border-yellow-500/30 px-2 py-0.5">{cat.tier}</span>
              </div>
              {/* Skills */}
              <div>
                {cat.skills.map(s => (
                  <SkillRow key={s.name} name={s.name} level={s.level} rarity={s.rarity} isVisible={isVisible} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Passive abilities */}
        <div className="game-card p-6">
          <p className="pixel text-[0.45rem] text-slate-400 tracking-widest mb-5">◎ PASSIVE ABILITIES (SOFT SKILLS)</p>
          <div className={`flex flex-wrap gap-3 stagger-parent ${isVisible ? 'section-visible' : ''}`}>
            {[
              { name: '🔍 Problem Solving', tier: 'MAXED' },
              { name: '🤝 Team Collaboration', tier: 'HIGH' },
              { name: '⚡ Adaptability', tier: 'MAXED' },
              { name: '💬 Communication', tier: 'HIGH' },
              { name: '📐 Critical Thinking', tier: 'MAXED' },
              { name: '🚀 Fast Learner', tier: 'MAXED' },
              { name: '🔄 Agile Workflows', tier: 'HIGH' },
            ].map(s => (
              <div key={s.name} className="stagger-child game-card px-4 py-2 flex items-center gap-2">
                <span className="text-sm">{s.name}</span>
                <span className={`pixel text-[0.35rem] ${s.tier === 'MAXED' ? 'text-yellow-400' : 'text-cyan-400'}`}>[{s.tier}]</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
