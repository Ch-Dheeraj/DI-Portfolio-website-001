import React from 'react';
import { ArrowUpRight, Terminal, Layers, Sparkles, Shield, Cpu, Code2 } from 'lucide-react';
import GlitchText from './GlitchText';

export default function Hero({ onOpenTerminal, onTriggerBurst, currentShape }) {
  const stats = [
    { label: 'PROJECTS DEPLOYED', val: '34+' },
    { label: 'FRAME BUDGET', val: '60 FPS' },
    { label: 'SYSTEM RELIABILITY', val: '99.9%' },
    { label: 'SPECIALIZATION', val: 'WebGL / REACT' }
  ];

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-4 sm:px-6 max-w-7xl mx-auto font-mono z-10">
      
      {/* Top HUD Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00f3ff]/10 border border-[#00f3ff]/30 text-[#00f3ff] text-xs font-semibold mb-8 backdrop-blur-md">
        <Sparkles size={14} className="animate-spin" />
        <GlitchText text="[SYSTEM_OPERATIVE // ALEX_VANCE]" />
        <span className="w-2 h-2 rounded-full bg-[#00f3ff] animate-ping ml-1" />
      </div>

      {/* Main Hero Headline */}
      <div className="max-w-4xl space-y-6">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-display tracking-tight text-white leading-[1.08]">
          CREATIVE FRONTEND <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] via-[#b026ff] to-[#ff0055]">
            <GlitchText text="[SYSTEM ARCHITECT]" />
          </span> & SHADERS
        </h1>

        <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl font-sans leading-relaxed">
          Specializing in spatial WebGL experiences, high-performance canvas geometry, interactive web applications, and cybernetic user interfaces with precision hover glitch mechanics.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <a
            href="#projects"
            className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00f3ff] text-black font-mono font-bold text-sm hover:bg-white transition-all shadow-[0_0_25px_rgba(0,243,255,0.4)]"
          >
            <span><GlitchText text="EXPLORE PROJECTS" /></span>
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <button
            onClick={onOpenTerminal}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0d0f17] border border-[#00f3ff]/40 text-[#00f3ff] hover:bg-[#00f3ff]/10 hover:border-[#00f3ff] transition-all font-mono font-semibold text-sm"
          >
            <Terminal size={18} />
            <span><GlitchText text="OPEN CLI TERMINAL" /></span>
          </button>

          <button
            onClick={onTriggerBurst}
            className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-400 hover:bg-rose-900/40 transition-all text-xs font-mono"
          >
            <Cpu size={16} />
            <span>GLITCH PULSE</span>
          </button>
        </div>
      </div>

      {/* Grid Status Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-[#00f3ff]/20">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-[#0d0f17]/80 border border-[#00f3ff]/20 hover:border-[#00f3ff] transition-all glitch-card-wrapper group"
          >
            <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-1">
              {stat.label}
            </div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-[#00f3ff] group-hover:text-[#ff0055] transition-colors">
              <GlitchText text={stat.val} />
            </div>
          </div>
        ))}
      </div>

      {/* Background shape indicator pill */}
      <div className="mt-8 text-xs text-slate-500 flex items-center gap-2">
        <Layers size={14} className="text-[#00f3ff]" />
        <span>Active Background Shape: <strong className="text-slate-300 capitalize">{currentShape}</strong></span>
      </div>
    </section>
  );
}
