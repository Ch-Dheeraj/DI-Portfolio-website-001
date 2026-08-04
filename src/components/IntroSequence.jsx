import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Play, SkipForward } from 'lucide-react';

export default function IntroSequence({ onEnterPortfolio }) {
  const [phase, setPhase] = useState('init');
  const [scrambleChar, setScrambleChar] = useState('A');
  const [isLocked, setIsLocked] = useState(false);

  const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&$*+=";
  const timerRefs = useRef([]);

  const starShards = [
    { name: 'Vision', href: '#projects', tx: '-28vw', ty: '-18vh', rot: '-8deg', color: '#EC17A8', delay: '0s' },
    { name: 'Strategy', href: '#skills', tx: '0vw', ty: '-25vh', rot: '5deg', color: '#00C6E8', delay: '0.5s' },
    { name: 'Craft', href: '#projects', tx: '28vw', ty: '-18vh', rot: '-4deg', color: '#FFE100', delay: '0.9s' },
    { name: 'Systems', href: '#skills', tx: '-28vw', ty: '16vh', rot: '6deg', color: '#FF7A12', delay: '1.3s' },
    { name: 'Motion', href: '#hero', tx: '0vw', ty: '26vh', rot: '-6deg', color: '#2E4CE0', delay: '1.7s' },
    { name: 'Scale', href: '#contact', tx: '28vw', ty: '16vh', rot: '4deg', color: '#EC17A8', delay: '2.1s' }
  ];

  const clearAllTimers = () => {
    timerRefs.current.forEach(t => clearTimeout(t));
    timerRefs.current = [];
  };

  const playSequence = () => {
    clearAllTimers();
    setPhase('init');
    setIsLocked(false);
    setScrambleChar('A');

    const schedule = [
      { t: 0, fn: () => setPhase('glitch') },
      { t: 550, fn: () => {
          setPhase('letters-scramble');
          const scrambleInterval = setInterval(() => {
            setScrambleChar(charset[Math.floor(Math.random() * charset.length)]);
          }, 45);
          timerRefs.current.push(scrambleInterval);
        } 
      },
      { t: 1500, fn: () => {
          setPhase('letters-lock');
          setScrambleChar('D');
          setIsLocked(true);
        }
      },
      { t: 2200, fn: () => setPhase('glass-form') },
      { t: 3500, fn: () => setPhase('vanish') },
      { t: 4250, fn: () => setPhase('blank') },
      { t: 4800, fn: () => setPhase('cracks2') },
      { t: 5500, fn: () => setPhase('blast') },
      { t: 6250, fn: () => setPhase('settle') },
      { t: 7300, fn: () => setPhase('cta') }
    ];

    schedule.forEach(step => {
      const h = setTimeout(step.fn, step.t);
      timerRefs.current.push(h);
    });
  };

  const skipToEnd = () => {
    clearAllTimers();
    setPhase('cta');
    setScrambleChar('D');
    setIsLocked(true);
  };

  useEffect(() => {
    playSequence();
    return () => clearAllTimers();
  }, []);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans intro-stage">
      
      {/* Scanline & Ambient Grain */}
      <div className="intro-scanlines" />
      <div className={`intro-grain ${phase === 'glitch' ? 'animate-pulse opacity-20' : ''}`} />

      {/* Shot 1: Letter Formation & Scramble */}
      {(phase === 'letters-scramble' || phase === 'letters-lock' || phase === 'glass-form') && (
        <div className={`relative z-10 flex items-center justify-center transition-opacity duration-500 ${phase === 'vanish' ? 'opacity-0' : 'opacity-100'}`}>
          <div className={`w-[180px] h-[220px] flex items-center justify-center font-display font-black text-8xl md:text-9xl tracking-tight transition-all ${
            isLocked ? 'letter-slot-locked scale-100' : 'text-[#0b0f14]'
          }`}>
            <span>{scrambleChar}</span>
          </div>
        </div>
      )}

      {/* Shot 2: Beveled Frosted Glass Card */}
      {(phase === 'glass-form' || phase === 'vanish') && (
        <div className={`absolute z-10 w-[260px] h-[340px] md:w-[320px] md:h-[400px] transition-all duration-700 ease-out ${
          phase === 'glass-form' 
            ? 'opacity-100 scale-100' 
            : 'opacity-0 scale-95 blur-md'
        }`}>
          <div className="absolute inset-0 glass-card-shape glass-card-shine" />
          <div className="absolute inset-0 glass-card-shape p-[1px] bg-gradient-to-tr from-[#00b8a0] via-[#c85a8f] to-[#e8a628] opacity-70" />
        </div>
      )}

      {/* Shot 3: Comic Hairline Black Cracks */}
      {(phase === 'cracks2' || phase === 'blast') && (
        <svg className={`absolute inset-0 w-full h-full z-20 pointer-events-none transition-opacity duration-300 ${
          phase === 'blast' ? 'opacity-0' : 'opacity-100'
        }`} viewBox="0 0 1000 600" preserveAspectRatio="none">
          <g stroke="#111111" strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M500,300 L470,150 L520,40" className="animate-crack" />
            <path d="M500,300 L300,240 L120,260" className="animate-crack" style={{ animationDelay: '0.06s' }} />
            <path d="M500,300 L680,230 L860,260" className="animate-crack" style={{ animationDelay: '0.12s' }} />
            <path d="M500,300 L430,430 L380,560" className="animate-crack" style={{ animationDelay: '0.18s' }} />
            <path d="M500,300 L580,420 L640,560" className="animate-crack" style={{ animationDelay: '0.24s' }} />
            <path d="M500,300 L560,190 L700,120" className="animate-crack" style={{ animationDelay: '0.3s' }} />
          </g>
        </svg>
      )}

      {/* Shot 4 & 5: Pop-Art Explosive Burst */}
      {(phase === 'blast' || phase === 'settle' || phase === 'cta') && (
        <div className={`absolute z-15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(85vw,680px)] h-[min(85vw,680px)] transition-all duration-700 ${
          phase === 'blast' 
            ? 'scale-100 opacity-100 rotate-0' 
            : 'scale-105 opacity-60 rotate-2'
        }`}>
          {/* Reference Pop-Art Burst Collage Artwork */}
          <img
            src="/assets/burst-4.png"
            alt="Pop Art Burst"
            className="w-full h-full object-contain filter drop-shadow-[0_10px_30px_rgba(17,17,17,0.3)] animate-pulse"
          />
        </div>
      )}

      {/* Shot 4: Character Silhouette / Figure Rise */}
      {(phase === 'blast' || phase === 'settle' || phase === 'cta') && (
        <div className={`absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(160px,20vw,260px)] transition-all duration-800 ease-out ${
          phase === 'blast'
            ? 'opacity-90 scale-95 translate-y-4'
            : 'opacity-100 scale-100 translate-y-0'
        }`}>
          <img
            src="/assets/character.png"
            alt="Character Operative"
            className="w-full h-auto object-contain filter drop-shadow-[0_0_20px_rgba(0,198,232,0.4)]"
          />
        </div>
      )}

      {/* Shot 5 & 6: 6 Pop-Art Star Navigation Shards */}
      {(phase === 'settle' || phase === 'cta') && (
        <div className="absolute inset-0 z-30 pointer-events-none">
          {starShards.map((star, idx) => (
            <div
              key={idx}
              className="absolute top-1/2 left-1/2 transition-all duration-1000 ease-out pointer-events-auto"
              style={{
                transform: (phase === 'settle' || phase === 'cta')
                  ? `translate(-50%, -50%) translate(${star.tx}, ${star.ty}) rotate(${star.rot})`
                  : 'translate(-50%, -50%) scale(0.1)',
                opacity: (phase === 'settle' || phase === 'cta') ? 1 : 0
              }}
            >
              <div className="relative group animate-bob" style={{ animationDelay: star.delay }}>
                
                {/* Star Icon Marker */}
                <button
                  onClick={onEnterPortfolio}
                  className="w-10 h-10 flex items-center justify-center transition-transform group-hover:scale-125"
                  aria-label={star.name}
                >
                  <svg className="w-8 h-8 filter drop-shadow-[2px_2px_0_rgba(17,17,17,0.9)] animate-star-pulse" viewBox="0 0 24 24">
                    <path
                      d="M12,0 L15,9 L24,12 L15,15 L12,24 L9,15 L0,12 L9,9 Z"
                      fill={star.color}
                      stroke="#111111"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Name Card Pop-up on Hover */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto bg-white border-2 border-[#111111] px-4 py-2 flex items-center gap-2 shadow-[5px_5px_0_rgba(17,17,17,0.9)] font-mono text-xs font-bold text-[#111111] whitespace-nowrap clip-path-corner">
                  <span>{star.name}</span>
                  <ArrowUpRight size={14} style={{ color: star.color }} />
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* Shot 6: Main CTA Enter Button */}
      {(phase === 'cta') && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-3 animate-in fade-in duration-500">
          <button
            onClick={onEnterPortfolio}
            className="px-8 py-3.5 rounded-full bg-[#111111] text-white font-mono text-xs font-bold tracking-widest uppercase hover:bg-[#EC17A8] transition-colors shadow-[0_0_25px_rgba(236,23,168,0.4)] flex items-center gap-2 group"
          >
            <span>ENTER SYSTEM PORTFOLIO</span>
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      )}

      {/* Controls: Replay & Skip */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 font-mono">
        <button
          onClick={playSequence}
          className="flex items-center gap-1.5 text-[11px] px-3.5 py-1.5 rounded-full bg-slate-900/10 border border-slate-900/20 text-[#111111] hover:bg-slate-900/20 backdrop-blur-md transition-all"
        >
          <Play size={12} />
          <span>Replay Intro</span>
        </button>

        <button
          onClick={skipToEnd}
          className="flex items-center gap-1.5 text-[11px] px-3.5 py-1.5 rounded-full bg-slate-900/10 border border-slate-900/20 text-[#111111] hover:bg-slate-900/20 backdrop-blur-md transition-all"
        >
          <SkipForward size={12} />
          <span>Skip</span>
        </button>
      </div>

    </div>
  );
}
