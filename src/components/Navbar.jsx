import React, { useState, useEffect } from 'react';
import { Cpu, Terminal, Radio, Activity, Play } from 'lucide-react';
import GlitchText from './GlitchText';

export default function Navbar({ onOpenTerminal, onReplayIntro, activeSection }) {
  const [ping, setPing] = useState(14);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * 6) + 12);
      setFps(Math.floor(Math.random() * 3) + 59);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'hero', label: '// HOME' },
    { id: 'projects', label: '// PROJECTS' },
    { id: 'skills', label: '// DIAGNOSTICS' },
    { id: 'contact', label: '// TRANSMIT' }
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#07080c]/80 backdrop-blur-md border-b border-[#00f3ff]/20 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded border border-[#00f3ff]/40 bg-[#00f3ff]/10 flex items-center justify-center text-[#00f3ff]">
            <Cpu size={18} className="animate-pulse" />
          </div>
          <div>
            <div className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <GlitchText text="[SYSTEM_V2.0]" />
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                ONLINE
              </span>
            </div>
            <div className="text-[10px] text-slate-400 flex items-center gap-2">
              <Activity size={10} className="text-[#00f3ff]" />
              <span>{fps} FPS</span>
              <span className="text-slate-600">|</span>
              <Radio size={10} className="text-emerald-400" />
              <span>{ping}ms</span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`transition-all duration-200 hover:text-[#00f3ff] ${
                activeSection === item.id 
                  ? 'text-[#00f3ff] font-bold border-b border-[#00f3ff] pb-0.5' 
                  : 'text-slate-400'
              }`}
            >
              <GlitchText text={item.label} />
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onReplayIntro}
            className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded border border-purple-500/40 bg-purple-950/40 text-purple-300 hover:bg-purple-900/40 transition-all font-semibold"
            title="Replay Intro Sequence"
          >
            <Play size={14} />
            <span className="hidden sm:inline">INTRO</span>
          </button>

          <button
            onClick={onOpenTerminal}
            className="flex items-center gap-2 text-xs px-3 py-1.5 rounded border border-[#00f3ff]/40 bg-[#00f3ff]/10 text-[#00f3ff] hover:bg-[#00f3ff]/20 hover:border-[#00f3ff] transition-all font-semibold"
          >
            <Terminal size={14} />
            <span className="hidden sm:inline"><GlitchText text="[CLI_TERMINAL]" /></span>
          </button>
        </div>
      </div>
    </header>
  );
}
