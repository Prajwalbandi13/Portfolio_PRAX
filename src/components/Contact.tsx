import { useState, useEffect } from 'react';
import { Mail, MapPin, Linkedin, Github, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

type Status = 'idle' | 'loading' | 'success' | 'error';

const BOOT_LINES = [
  '> INITIALIZING COMMS TERMINAL...',
  '> ENCRYPTION: AES-256 ACTIVE',
  '> UPLINK: ESTABLISHED',
  '> CHANNEL STATUS: OPEN',
  '> READY TO RECEIVE TRANSMISSION.',
];

function TerminalBoot() {
  const [lines, setLines] = useState<string[]>([]);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      if (i < BOOT_LINES.length) { setLines(l => [...l, BOOT_LINES[i]]); i++; }
      else clearInterval(t);
    }, 280);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="mb-4">
      {lines.map((l, i) => <div key={i} className="terminal-line text-xs">{l}</div>)}
    </div>
  );
}

export default function Contact() {
  const { ref, isVisible } = useIntersectionObserver(0.08);
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" ref={ref as React.RefObject<HTMLElement>}
      className={`py-24 px-6 section-hidden ${isVisible ? 'section-visible' : ''}`}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="stage-label block mb-3 tracking-[0.2em]">◈ STAGE 6 — COMMS TERMINAL ◈</p>
          <h2 className="pixel text-xl sm:text-2xl text-white">SEND TRANSMISSION</h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left – Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {/* Terminal status */}
            <div className="terminal p-4">
              {isVisible && <TerminalBoot />}
              <div className="terminal-line text-xs flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse inline-block" />
                OPERATOR: PRAJWAL.EXE
              </div>
            </div>

            {/* Contact links */}
            <div className="game-card p-5 space-y-4">
              <p className="pixel text-[0.38rem] text-slate-500 tracking-widest">CONTACT NODES</p>
              {[
                { Icon: Mail, label: 'EMAIL', value: 'prajwalsbandiwaddar@gmail.com', href: 'mailto:prajwalsbandiwaddar@gmail.com', color: 'text-cyan-400' },
                { Icon: MapPin, label: 'LOCATION', value: 'Bangalore, India', href: null, color: 'text-teal-400' },
                { Icon: Linkedin, label: 'LINKEDIN', value: 'linkedin.com/in/prajwal-b', href: 'https://linkedin.com', color: 'text-blue-400' },
                { Icon: Github, label: 'GITHUB', value: 'github.com/prajwal-b', href: 'https://github.com', color: 'text-purple-400' },
              ].map(({ Icon, label, value, href, color }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className={`w-8 h-8 bg-[#061018] border border-cyan-500/15 flex items-center justify-center flex-shrink-0`}>
                    <Icon style={{ width: 15, height: 15 }} className={color} />
                  </div>
                  <div>
                    <p className="pixel text-[0.35rem] text-slate-500 mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                        className="text-xs text-slate-200 hover:text-cyan-400 transition-colors break-all">{value}</a>
                    ) : (
                      <span className="text-xs text-slate-200">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Status */}
            <div className="game-card pixel-border-green p-4">
              <p className="pixel text-[0.38rem] text-emerald-400 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse inline-block" />
                RECRUITMENT STATUS: OPEN
              </p>
              <p className="text-slate-400 text-xs leading-relaxed">
                Available for full-time roles, internships, AI/ML projects, and research collaborations.
              </p>
            </div>
          </div>

          {/* Right – Form */}
          <div className="lg:col-span-3">
            <div className="terminal p-6 border-green-500/40">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400" style={{ filter: 'drop-shadow(0 0 12px rgba(52,211,153,0.5))' }} />
                  <div>
                    <p className="pixel text-[0.5rem] text-emerald-400 mb-2">TRANSMISSION SENT!</p>
                    <p className="text-slate-400 text-sm">Your message has been received. Will respond shortly.</p>
                  </div>
                  <button className="btn-game-outline text-xs mt-2" onClick={() => setStatus('idle')}>SEND ANOTHER</button>
                </div>
              ) : (
                <>
                  <p className="terminal-line text-xs mb-4">{'> COMPOSE MESSAGE:'}</p>
                  <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="pixel text-[0.35rem] text-emerald-400/60 block mb-1">NAME *</label>
                        <input name="name" value={form.name} onChange={onChange} required
                          placeholder="Your name" className="terminal-input" />
                      </div>
                      <div>
                        <label className="pixel text-[0.35rem] text-emerald-400/60 block mb-1">EMAIL *</label>
                        <input name="email" type="email" value={form.email} onChange={onChange} required
                          placeholder="your@email.com" className="terminal-input" />
                      </div>
                    </div>
                    <div>
                      <label className="pixel text-[0.35rem] text-emerald-400/60 block mb-1">SUBJECT *</label>
                      <input name="subject" value={form.subject} onChange={onChange} required
                        placeholder="Message subject..." className="terminal-input" />
                    </div>
                    <div>
                      <label className="pixel text-[0.35rem] text-emerald-400/60 block mb-1">MESSAGE *</label>
                      <textarea name="message" value={form.message} onChange={onChange} required
                        rows={5} placeholder="Enter your message here..." className="terminal-input resize-none" />
                    </div>
                    {status === 'error' && (
                      <p className="terminal-line text-xs text-red-400">{'> ERROR: Transmission failed. Contact directly via email.'}</p>
                    )}
                    <button type="submit" disabled={status === 'loading'}
                      className="btn-game w-full flex items-center justify-center gap-2 disabled:opacity-50">
                      {status === 'loading'
                        ? <><Loader2 className="w-3.5 h-3.5 animate-spin" />SENDING...</>
                        : <><Send className="w-3.5 h-3.5" />TRANSMIT MESSAGE</>
                      }
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
