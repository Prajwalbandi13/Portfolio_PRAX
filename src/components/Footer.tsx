import { Github, Linkedin, Mail, Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-cyan-500/10">
      <div className="pixel-divider mb-6" />
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span className="pixel text-[0.42rem] text-slate-500 tracking-widest">PRAJWAL.EXE v1.0.0</span>
        </div>
        <p className="pixel text-[0.38rem] text-slate-600 tracking-widest">
          BUILT WITH REACT + TAILWIND + FASTAPI
        </p>
        <div className="flex items-center gap-4">
          {[
            { Icon: Github, href: 'https://github.com' },
            { Icon: Linkedin, href: 'https://linkedin.com' },
            { Icon: Mail, href: 'mailto:prajwalsbandiwaddar@gmail.com' },
          ].map(({ Icon, href }) => (
            <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="w-7 h-7 border border-cyan-500/20 flex items-center justify-center text-slate-600 hover:text-cyan-400 hover:border-cyan-500/50 transition-all">
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
