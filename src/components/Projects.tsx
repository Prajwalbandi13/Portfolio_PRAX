import { ExternalLink, Github, Brain, Shield, TrendingUp, Lock } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const MISSIONS = [
  {
    id: 'M-001',
    clearance: 'CLASSIFIED → REVEALED',
    title: 'AI-Powered Contextual Research Assistant',
    codename: 'PROJECT ORACLE',
    difficulty: '★★★★☆',
    status: 'COMPLETED',
    desc: 'An AI-powered research assistant that suggests relevant papers, generates insightful summaries, and creates citations from user queries using transformer models and semantic search.',
    objective: 'Automate academic research discovery and summarization at scale.',
    tags: ['React.js', 'FastAPI', 'Python', 'Transformers', 'BeautifulSoup', 'Scikit-Learn'],
    icon: Brain,
    image: 'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=600',
    reward: '+850 XP',
    accent: 'cyan',
  },
  {
    id: 'M-002',
    clearance: 'CLASSIFIED → REVEALED',
    title: 'Agentic AI for Digital Fraud Prevention',
    codename: 'PROJECT SENTINEL',
    difficulty: '★★★★★',
    status: 'COMPLETED',
    desc: 'A multi-agent AI system for real-time fraud detection using anomaly detection and behavioral analysis — enabling adaptive, proactive security at enterprise scale.',
    objective: 'Deploy autonomous agents to detect, flag, and neutralize digital fraud in real time.',
    tags: ['Python', 'Multi-Agent AI', 'LangChain', 'Anomaly Detection', 'Behavioral Analysis'],
    icon: Shield,
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=600',
    reward: '+1200 XP',
    accent: 'green',
  },
  {
    id: 'M-003',
    clearance: 'CLASSIFIED → REVEALED',
    title: 'AI-Powered Personal Finance Risk Analyzer',
    codename: 'PROJECT NAVIGATOR',
    difficulty: '★★★☆☆',
    status: 'COMPLETED',
    desc: 'An interactive financial assistant analyzing spending patterns, predicting financial risks, and providing personalized saving strategies via ML models.',
    objective: 'Give individuals AI-powered financial intelligence and risk prediction.',
    tags: ['Python', 'Streamlit', 'Scikit-Learn', 'Firebase', 'Data Analysis', 'ML'],
    icon: TrendingUp,
    image: 'https://images.pexels.com/photos/187041/pexels-photo-187041.jpeg?auto=compress&cs=tinysrgb&w=600',
    reward: '+700 XP',
    accent: 'purple',
  },
];

const ACCENT_STYLES: Record<string, { border: string; glow: string; tag: string }> = {
  cyan:   { border: 'border-cyan-500/40', glow: 'hover:shadow-cyan-500/15',  tag: 'text-cyan-400' },
  green:  { border: 'border-emerald-500/40', glow: 'hover:shadow-emerald-500/15', tag: 'text-emerald-400' },
  purple: { border: 'border-purple-500/40', glow: 'hover:shadow-purple-500/15', tag: 'text-purple-400' },
};

export default function Projects() {
  const { ref, isVisible } = useIntersectionObserver(0.08);

  return (
    <section id="projects" ref={ref as React.RefObject<HTMLElement>}
      className={`py-24 px-6 section-hidden ${isVisible ? 'section-visible' : ''}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="stage-label block mb-3 tracking-[0.2em]">◈ STAGE 4 — MISSION ARCHIVE ◈</p>
          <h2 className="pixel text-xl sm:text-2xl text-white">CLASSIFIED MISSIONS</h2>
          <p className="mono text-sm text-slate-500 mt-3">// ACCESS LEVEL: GRANTED — FULL DECLASS</p>
        </div>

        {/* Mission cards */}
        <div className={`grid md:grid-cols-3 gap-6 stagger-parent ${isVisible ? 'section-visible' : ''}`}>
          {MISSIONS.map((m) => {
            const Icon = m.icon;
            const style = ACCENT_STYLES[m.accent];
            return (
              <div key={m.id} className={`stagger-child mission-card ${style.border} ${style.glow} group`}>
                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <img src={m.image} alt={m.title}
                    className="w-full h-full object-cover opacity-50 transition-transform duration-400 group-hover:scale-105 group-hover:opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />

                  {/* Overlay info */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <Lock className="w-3 h-3 text-yellow-400" />
                    <span className="pixel text-[0.35rem] text-yellow-400">{m.clearance}</span>
                  </div>
                  <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a href="#" className="w-7 h-7 bg-[#050a14]/80 border border-cyan-500/30 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors">
                      <Github style={{ width: 13, height: 13 }} />
                    </a>
                    <a href="#" className="w-7 h-7 bg-[#050a14]/80 border border-cyan-500/30 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors">
                      <ExternalLink style={{ width: 13, height: 13 }} />
                    </a>
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-7 h-7 bg-[#050a14]/80 border border-cyan-500/20 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-cyan-400" />
                    </div>
                    <span className={`pixel text-[0.38rem] ${style.tag}`}>{m.codename}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  {/* Mission header */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="pixel text-[0.35rem] text-slate-500">{m.id}</span>
                    <span className="pixel text-[0.35rem] text-emerald-400">{m.status}</span>
                  </div>
                  <h3 className="font-bold text-white text-sm mb-2 leading-snug group-hover:text-cyan-200 transition-colors">{m.title}</h3>

                  {/* Difficulty */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="pixel text-[0.35rem] text-slate-500">DIFFICULTY</span>
                    <span className="text-yellow-400 text-xs">{m.difficulty}</span>
                    <span className="pixel text-[0.35rem] text-yellow-400 ml-auto">{m.reward}</span>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed mb-3">{m.desc}</p>

                  {/* Objective */}
                  <div className="bg-[#061018] border-l-2 border-cyan-500/50 px-3 py-2 mb-3">
                    <p className="pixel text-[0.32rem] text-cyan-500 mb-1">OBJECTIVE</p>
                    <p className="text-slate-400 text-xs">{m.objective}</p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {m.tags.map(t => <span key={t} className="game-tag">{t}</span>)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-game-outline inline-flex items-center gap-2">
            <Github className="w-3.5 h-3.5" /> VIEW ALL ON GITHUB
          </a>
        </div>
      </div>
    </section>
  );
}
