import { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map(n => n.href.slice(1));
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.4 }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#020817]/90 backdrop-blur-xl border-b border-cyan-500/10 shadow-lg shadow-black/20' : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-sm tracking-tight hidden sm:block" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Prajwal<span className="gradient-text">.</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map(item => (
            <button key={item.href} onClick={() => scrollTo(item.href)}
              className={`nav-link ${active === item.href.slice(1) ? 'active' : ''}`}>
              {item.label}
            </button>
          ))}
        </nav>

        <a href="mailto:prajwalsbandiwaddar@gmail.com"
          className="hidden md:flex text-xs font-medium px-4 py-2 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition-all mono">
          Hire Me
        </a>

        <button className="md:hidden text-slate-400 hover:text-cyan-400 transition-colors p-1"
          onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div className={`md:hidden transition-all duration-300 overflow-hidden ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <nav className="px-6 py-4 bg-[#020817]/95 backdrop-blur-xl border-b border-cyan-500/10 flex flex-col gap-4">
          {NAV_ITEMS.map(item => (
            <button key={item.href} onClick={() => scrollTo(item.href)}
              className={`nav-link text-left ${active === item.href.slice(1) ? 'active' : ''}`}>
              {item.label}
            </button>
          ))}
          <a href="mailto:prajwalsbandiwaddar@gmail.com"
            className="text-xs font-medium px-4 py-2 rounded-lg border border-cyan-500/30 text-cyan-400 text-center hover:bg-cyan-500/10 transition-all mono">
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  );
}
