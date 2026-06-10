import { useEffect, useState } from 'react';

interface RobotProps {
  state: 'idle' | 'walk' | 'talk' | 'celebrate';
  dialogue: string;
  side?: 'left' | 'right';
  xPercent?: number;
}

const SECTION_DIALOGUES: Record<string, string[]> = {
  hero:         ['PRAX ONLINE!', "I'm your guide, PRAX!", 'Welcome to PRAJWAL.EXE!'],
  about:        ['LOADING PROFILE...', 'Impressive skill set!', 'Meet the developer!'],
  skills:       ['SKILL MATRIX LOADED!', 'Python: MAXED OUT!', 'This loadout is INSANE!'],
  experience:   ['QUEST LOG OPEN...', 'SDE Intern @ Aurigo!', 'Active missions found!'],
  projects:     ['MISSION FILES FOUND!', 'AI projects: NEXT LEVEL!', 'CLASSIFIED REVEALED!'],
  achievements: ['TROPHY ROOM OPEN!', 'Bosch Hackathon: WIN!', 'ACHIEVEMENT GET!'],
  contact:      ['COMMS OPEN!', 'Want to recruit this dev?', 'TRANSMIT MESSAGE!'],
};

function useDialogueRotation(section: string) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
    setCharIdx(0);
    setDisplayed('');
  }, [section]);

  useEffect(() => {
    const lines = SECTION_DIALOGUES[section] ?? ['...'];
    const current = lines[idx % lines.length];
    if (charIdx < current.length) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      }, 38);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setIdx(i => i + 1);
        setCharIdx(0);
        setDisplayed('');
      }, 2500);
      return () => clearTimeout(t);
    }
  }, [charIdx, idx, section]);

  return displayed;
}

export default function Robot({ state, dialogue, side = 'left', xPercent = 15 }: RobotProps) {
  const liveText = useDialogueRotation(dialogue);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 500);
    return () => clearTimeout(t);
  }, []);

  if (!mounted) return null;

  const isWalking = state === 'walk';
  const isCelebrating = state === 'celebrate';

  return (
    <div
      className={`fixed bottom-0 z-40 flex flex-col ${side === 'left' ? 'items-start' : 'items-end'} transition-all duration-700 hidden sm:flex`}
      style={{
        left: side === 'left' ? `${xPercent}%` : 'auto',
        right: side === 'right' ? `${100 - xPercent}%` : 'auto',
      }}
    >
      {/* Speech bubble */}
      <div className={`speech-bubble${side === 'right' ? ' speech-bubble-right' : ''} px-3 py-2.5 mb-2 max-w-[200px] min-w-[150px]`}>
        <p className="pixel text-[0.36rem] text-cyan-500 mb-1 tracking-widest">PRAX &gt;</p>
        <p className="mono text-[0.6rem] text-cyan-200 leading-relaxed min-h-[2rem]">
          {liveText}<span className="animate-pulse text-cyan-400">_</span>
        </p>
      </div>

      {/* Robot image */}
      <div
        className="relative"
        style={{ marginBottom: '-8px' }}
      >
        {/* Ground shadow */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-12 h-2 rounded-full bg-black/25 blur-sm" />

        <img
          src="/white-robot-with-smile-face-in-pixel-art-style-vector-removebg-preview.png"
          alt="PRAX"
          className={`
            select-none pointer-events-none
            ${isWalking ? 'robot-walk' : isCelebrating ? 'bob' : 'robot-idle'}
          `}
          style={{
            width: '92px',
            height: 'auto',
            imageRendering: 'pixelated',
            filter: 'drop-shadow(0 0 8px rgba(0,229,255,0.4))',
          }}
        />
      </div>
    </div>
  );
}
