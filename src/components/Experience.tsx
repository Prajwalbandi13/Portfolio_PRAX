import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { CheckCircle2, Clock } from 'lucide-react';

const QUESTS = [
  {
    status: 'ACTIVE',
    type: 'MAIN QUEST',
    title: 'SDE Intern — Aurigo Software Technologies',
    period: 'JUN 2025 → PRESENT',
    location: 'Bangalore, India',
    objectives: [
      'Build and enhance features using C#, JavaScript, and MySQL in enterprise environment',
      'Collaborate with senior engineers in agile development workflows',
      'Optimize modules, refine business logic, and implement efficient solutions',
      'Improve application reliability and performance across production systems',
    ],
    rewards: ['Real-world enterprise exp', '+500 EXP', 'Agile workflow mastery'],
    tags: ['C#', 'JavaScript', 'MySQL', 'Agile', 'Full-Stack'],
    xp: 500,
    color: 'border-cyan-500/50',
    labelColor: 'text-cyan-400 border-cyan-500/40',
  },
];

const EDU_QUESTS = [
  {
    status: 'IN PROGRESS',
    type: 'SIDE QUEST',
    title: 'B.E. Computer Science & Business Systems',
    period: '2022 → 2026',
    location: 'JSSSTU Mysore, India',
    objectives: [
      'Maintaining CGPA of 9.50 — top performance tier',
      'Completed courses: DSA, AI/ML, Software Engineering, Cloud Computing, Database Systems',
      'Active participant in national-level hackathons and tech competitions',
      'Building impactful AI projects alongside academics',
    ],
    rewards: ['CGPA 9.50 achievement', '+1200 EXP', 'CS fundamentals mastered'],
    tags: ['AI/ML', 'DSA', 'Software Eng.', 'Cloud', 'CGPA 9.50'],
    xp: 1200,
    color: 'border-teal-500/50',
    labelColor: 'text-teal-400 border-teal-500/40',
  },
];

function QuestCard({ q, index, isVisible }: { q: typeof QUESTS[0]; index: number; isVisible: boolean }) {
  const isActive = q.status === 'ACTIVE' || q.status === 'IN PROGRESS';

  return (
    <div className={`mission-card p-6 transition-all duration-600 ${q.color} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 0.15}s` }}>
      {/* Quest header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`pixel text-[0.38rem] border px-2 py-0.5 ${q.labelColor}`}>{q.type}</span>
            <span className={`pixel text-[0.38rem] px-2 py-0.5 border ${isActive ? 'text-emerald-400 border-emerald-500/40' : 'text-slate-500 border-slate-700'}`}>
              {q.status}
            </span>
          </div>
          <h3 className="text-base font-bold text-white leading-tight">{q.title}</h3>
        </div>
        <div className="text-right">
          <div className="mono text-xs text-slate-400 flex items-center gap-1 justify-end">
            <Clock className="w-3 h-3" />{q.period}
          </div>
          <div className="text-xs text-slate-500">{q.location}</div>
          <div className="pixel text-[0.4rem] text-yellow-400 mt-1">+{q.xp} XP</div>
        </div>
      </div>

      {/* Objectives */}
      <div className="mb-4">
        <p className="pixel text-[0.38rem] text-slate-500 tracking-widest mb-2">OBJECTIVES</p>
        <ul className="space-y-1.5">
          {q.objectives.map((o, i) => (
            <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
              {o}
            </li>
          ))}
        </ul>
      </div>

      {/* Rewards */}
      <div className="mb-4 bg-[#061018] border border-yellow-500/15 p-3">
        <p className="pixel text-[0.38rem] text-yellow-400 tracking-widest mb-2">REWARDS EARNED</p>
        <div className="flex flex-wrap gap-2">
          {q.rewards.map(r => (
            <span key={r} className="mono text-xs text-yellow-300 bg-yellow-500/8 border border-yellow-500/20 px-2 py-0.5">{r}</span>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {q.tags.map(t => <span key={t} className="game-tag">{t}</span>)}
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref, isVisible } = useIntersectionObserver(0.08);

  return (
    <section id="experience" ref={ref as React.RefObject<HTMLElement>}
      className={`py-24 px-6 section-hidden ${isVisible ? 'section-visible' : ''}`}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="stage-label block mb-3 tracking-[0.2em]">◈ STAGE 3 — QUEST LOG ◈</p>
          <h2 className="pixel text-xl sm:text-2xl text-white">COMPLETED MISSIONS</h2>
        </div>

        <div className="space-y-6">
          <div>
            <p className="pixel text-[0.42rem] text-cyan-400 tracking-widest mb-5 flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-400 inline-block animate-pulse" />
              WORK EXPERIENCE
            </p>
            {QUESTS.map((q, i) => <QuestCard key={i} q={q} index={i} isVisible={isVisible} />)}
          </div>

          <div>
            <p className="pixel text-[0.42rem] text-teal-400 tracking-widest mb-5 flex items-center gap-2">
              <span className="w-2 h-2 bg-teal-400 inline-block animate-pulse" />
              EDUCATION
            </p>
            {EDU_QUESTS.map((q, i) => <QuestCard key={i} q={q} index={i} isVisible={isVisible} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
