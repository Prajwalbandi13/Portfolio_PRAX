import { Trophy, Medal, Award, BookOpen, Code2, CheckCircle2, Star } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const HACKATHONS = [
  {
    Icon: Trophy, rank: '🥇 GRAND FINALIST',
    event: 'SAP Hackfest 2025',
    desc: "Competed among India's best developers, reaching the grand finals of SAP's flagship innovation hackathon.",
    xp: '+2000 XP', rarity: 'LEGENDARY', color: 'text-yellow-400', border: 'border-yellow-500/40', bg: 'bg-yellow-500/6',
  },
  {
    Icon: Medal, rank: '🥇 WINNER',
    event: 'Bosch Hackathon @ IIT Hyderabad',
    desc: 'First place at the Bosch-organized hackathon held at IIT Hyderabad — one of India\'s premier technical institutes.',
    xp: '+1800 XP', rarity: 'LEGENDARY', color: 'text-cyan-400', border: 'border-cyan-500/40', bg: 'bg-cyan-500/6',
  },
  {
    Icon: Award, rank: '🥇 WINNER',
    event: 'Vidyavardhaka National Hackathon',
    desc: 'Top prize at a national hackathon — recognizing innovative problem-solving and exceptional technical depth.',
    xp: '+1500 XP', rarity: 'EPIC', color: 'text-purple-400', border: 'border-purple-500/40', bg: 'bg-purple-500/6',
  },
];

const CERTS = [
  { Icon: Code2, name: 'C++ with DSA', level: 'ADVANCED' },
  { Icon: Code2, name: 'C/C++ Programming', level: 'ADVANCED' },
  { Icon: CheckCircle2, name: 'Problem Solving', level: 'EXPERT' },
  { Icon: BookOpen, name: 'Python', level: 'ADVANCED' },
  { Icon: BookOpen, name: 'SQL', level: 'INTERMEDIATE' },
];

export default function Achievements() {
  const { ref, isVisible } = useIntersectionObserver(0.08);

  return (
    <section id="achievements" ref={ref as React.RefObject<HTMLElement>}
      className={`py-24 px-6 section-hidden ${isVisible ? 'section-visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="stage-label block mb-3 tracking-[0.2em]">◈ STAGE 5 — TROPHY ROOM ◈</p>
          <h2 className="pixel text-xl sm:text-2xl text-white">ACHIEVEMENT UNLOCKED</h2>
        </div>

        {/* Achievement unlocked banner */}
        <div className="game-card pixel-border-gold p-4 flex items-center gap-4 mb-10">
          <Star className="w-8 h-8 text-yellow-400 flex-shrink-0 glow-pulse" />
          <div>
            <p className="pixel text-[0.45rem] text-yellow-400 tracking-widest">ACHIEVEMENT HUNTER</p>
            <p className="text-slate-300 text-sm mt-0.5">3 Hackathon wins + 5 certifications + 3 AI projects shipped</p>
          </div>
          <div className="ml-auto pixel text-[0.5rem] text-yellow-400 whitespace-nowrap">+5300 XP TOTAL</div>
        </div>

        {/* Hackathon trophies */}
        <div className="mb-12">
          <p className="pixel text-[0.42rem] text-yellow-400 tracking-widest mb-6 flex items-center gap-2">
            <Trophy className="w-3.5 h-3.5" />HACKATHON VICTORIES
          </p>
          <div className={`grid md:grid-cols-3 gap-5 stagger-parent ${isVisible ? 'section-visible' : ''}`}>
            {HACKATHONS.map(h => (
              <div key={h.event} className={`stagger-child achievement-badge p-5 ${h.border} ${h.bg}`}>
                <div className="flex items-start justify-between mb-3">
                  <h.Icon className={`w-8 h-8 ${h.color}`} />
                  <div className="text-right">
                    <span className={`pixel text-[0.35rem] ${h.color}`}>{h.rarity}</span>
                    <div className="pixel text-[0.38rem] text-yellow-400 mt-0.5">{h.xp}</div>
                  </div>
                </div>
                <p className={`pixel text-[0.42rem] ${h.color} mb-1.5`}>{h.rank}</p>
                <h3 className="font-bold text-white text-sm mb-2 leading-tight">{h.event}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pixel-divider mb-12" />

        {/* Certifications */}
        <div className="mb-12">
          <p className="pixel text-[0.42rem] text-cyan-400 tracking-widest mb-6 flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5" />SKILL CERTIFICATES UNLOCKED
          </p>
          <div className={`flex flex-wrap gap-4 stagger-parent ${isVisible ? 'section-visible' : ''}`}>
            {CERTS.map(c => (
              <div key={c.name} className="stagger-child game-card flex items-center gap-3 px-5 py-3">
                <div className="w-8 h-8 bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <c.Icon className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{c.name}</div>
                  <div className="pixel text-[0.35rem] text-cyan-400 mt-0.5">{c.level}</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Total stats callout */}
        <div className="game-card pixel-border p-8">
          <p className="pixel text-[0.42rem] text-cyan-400 text-center tracking-widest mb-6">◎ FINAL STATS</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { v: '3', l: 'HACK WINS', c: 'gold-text' },
              { v: '5+', l: 'CERTS', c: 'neon-text' },
              { v: '3+', l: 'AI PROJECTS', c: 'green-text' },
              { v: '+5K', l: 'TOTAL XP', c: 'gold-text' },
            ].map(s => (
              <div key={s.l}>
                <div className={`pixel text-2xl ${s.c} mb-1`}>{s.v}</div>
                <div className="pixel text-[0.38rem] text-slate-500 tracking-widest">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
