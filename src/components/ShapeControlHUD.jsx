import React, { useState } from 'react';
import { Box, Grid, Disc, Sparkles, Sliders, Shield, Zap, RefreshCw } from 'lucide-react';
import GlitchText from './GlitchText';

export default function ShapeControlHUD({ 
  shapeMode, 
  setShapeMode, 
  colorPalette, 
  setColorPalette, 
  glitchIntensity, 
  setGlitchIntensity,
  showCRT,
  setShowCRT,
  onTriggerBurst
}) {
  const [isOpen, setIsOpen] = useState(false);

  const shapes = [
    { id: 'icosahedron', label: '3D Polyhedron', icon: Box },
    { id: 'grid', label: 'Cyber Grid', icon: Grid },
    { id: 'torus', label: 'Orbit Rings', icon: Disc },
    { id: 'particles', label: 'Matrix Nodes', icon: Sparkles }
  ];

  const palettes = [
    { id: 'cyberpunk', name: 'Cyberpunk (Cyan/Magenta)', color: 'bg-cyan-400' },
    { id: 'matrix', name: 'Matrix (Acid Green)', color: 'bg-emerald-400' },
    { id: 'neon', name: 'Neon Vapor (Amber/Purple)', color: 'bg-amber-400' },
    { id: 'void', name: 'Deep Void (Sapphire)', color: 'bg-blue-400' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 font-mono">
      {/* Expanded Control Modal */}
      {isOpen && (
        <div className="mb-4 w-80 bg-[#0d0f17]/95 border border-[#00f3ff]/30 p-4 rounded-xl backdrop-blur-md shadow-2xl shadow-[#00f3ff]/10 space-y-4 animate-in fade-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between border-b border-[#00f3ff]/20 pb-2">
            <div className="flex items-center gap-2 text-[#00f3ff] text-xs font-semibold uppercase tracking-wider">
              <Sliders size={14} className="animate-spin" />
              <span>[SYSTEM_HUD // CONTROL]</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white text-xs px-1 hover:bg-[#00f3ff]/20 rounded"
            >
              ✕
            </button>
          </div>

          {/* Geometry Selector */}
          <div>
            <label className="text-[10px] text-slate-400 uppercase tracking-widest block mb-2">
              Background Geometry
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {shapes.map((s) => {
                const Icon = s.icon;
                const active = shapeMode === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setShapeMode(s.id)}
                    className={`flex items-center gap-2 text-xs px-2.5 py-2 rounded-lg border transition-all ${
                      active 
                        ? 'bg-[#00f3ff]/15 border-[#00f3ff] text-[#00f3ff] shadow-[0_0_10px_rgba(0,243,255,0.2)]' 
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                    }`}
                  >
                    <Icon size={14} />
                    <span className="truncate">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Palette Selector */}
          <div>
            <label className="text-[10px] text-slate-400 uppercase tracking-widest block mb-2">
              Color Protocol
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {palettes.map((p) => {
                const active = colorPalette === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setColorPalette(p.id)}
                    className={`flex items-center gap-2 text-xs px-2 py-1.5 rounded-lg border text-left transition-all ${
                      active
                        ? 'border-[#00f3ff] text-white bg-[#00f3ff]/10'
                        : 'border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${p.color}`} />
                    <span className="truncate capitalize">{p.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CRT Scanline Toggle & Glitch Burst */}
          <div className="pt-2 border-t border-[#00f3ff]/15 flex items-center justify-between gap-2">
            <button
              onClick={() => setShowCRT(!showCRT)}
              className={`flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded border transition-all ${
                showCRT 
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              <Shield size={12} />
              <span>CRT Overlay</span>
            </button>

            <button
              onClick={onTriggerBurst}
              className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded border border-[#ff0055] bg-[#ff0055]/20 text-[#ff0055] hover:bg-[#ff0055]/30 transition-all font-semibold"
            >
              <Zap size={12} />
              <span>Glitch Pulse</span>
            </button>
          </div>
        </div>
      )}

      {/* Main HUD Toggle Switch */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0d0f17] border border-[#00f3ff]/40 text-[#00f3ff] shadow-[0_0_20px_rgba(0,243,255,0.2)] hover:border-[#00f3ff] hover:bg-[#00f3ff]/10 transition-all group"
      >
        <Sliders size={16} className="group-hover:rotate-90 transition-transform duration-300" />
        <span className="text-xs font-semibold tracking-wider">
          <GlitchText text="[GEOMETRY_HUD]" />
        </span>
        <span className="w-2 h-2 rounded-full bg-[#00f3ff] animate-ping" />
      </button>
    </div>
  );
}
