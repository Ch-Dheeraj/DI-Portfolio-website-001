import React, { useState } from 'react';
import { Cpu, Terminal, Code, Zap, CheckCircle2, ShieldAlert } from 'lucide-react';
import GlitchText from './GlitchText';

export default function SkillsDiagnostics() {
  const [activeTab, setActiveTab] = useState('glsl');

  const skills = [
    { name: 'FRONTEND_CORE (React/Next/TS)', level: 98, status: 'OPTIMIZED' },
    { name: 'WEBGL_GLSL_SHADERS', level: 92, status: 'HIGH_PERF' },
    { name: 'CANVAS_2D_3D_GEOMETRY', level: 95, status: 'ACTIVE' },
    { name: 'THREE_JS_R3F_SPATIAL', level: 90, status: 'ACTIVE' },
    { name: 'PERFORMANCE_GPU_TUNING', level: 94, status: 'STABLE' },
    { name: 'STATE_ARCHITECTURE_ZUSTAND', level: 96, status: 'VERIFIED' }
  ];

  const codeSnippets = {
    glsl: `// Raymarching Glitch Shader - Fragment
uniform vec2 u_resolution;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float slice = step(0.95, sin(uv.y * 120.0 + u_time * 15.0));
  vec3 col = vec3(0.0, 0.95, 1.0);
  col.r += slice * 0.4;
  col.b += sin(u_time * 2.0) * 0.2;
  gl_FragColor = vec4(col, 1.0);
}`,
    react: `// Custom Glitch Hook
export function useHoverGlitch(intensity = 1.0) {
  const [isGlitched, setIsGlitched] = useState(false);
  const trigger = useCallback(() => {
    setIsGlitched(true);
    setTimeout(() => setIsGlitched(false), 300 * intensity);
  }, [intensity]);

  return { isGlitched, trigger };
}`
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto font-mono z-10 relative">
      
      {/* Section Header */}
      <div className="mb-12">
        <div className="text-xs text-[#00f3ff] uppercase tracking-widest mb-2 flex items-center gap-2">
          <Cpu size={14} />
          <span>[SYSTEM // DIAGNOSTICS]</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
          SKILL MATRIX & <GlitchText text="[SYSTEM CAPABILITIES]" className="text-[#00f3ff]" />
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Skill Meters */}
        <div className="lg:col-span-7 space-y-4">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-[#0d0f17]/80 border border-[#00f3ff]/20 hover:border-[#00f3ff] p-4 rounded-xl space-y-2 transition-all glitch-card-wrapper"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200">
                  <GlitchText text={`> ${skill.name}`} />
                </span>
                <span className="text-[#00f3ff] font-bold">{skill.level}%</span>
              </div>

              {/* Progress Bar Container */}
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-[#00f3ff] via-[#b026ff] to-[#ff0055] transition-all duration-1000 shadow-[0_0_10px_rgba(0,243,255,0.5)]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
                <span>STATUS: <strong className="text-emerald-400">{skill.status}</strong></span>
                <span>LATENCY: 0.01ms</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Code Snippet Console Viewer */}
        <div className="lg:col-span-5 bg-[#0d0f17] border border-[#00f3ff]/30 rounded-xl p-5 flex flex-col justify-between shadow-2xl">
          <div>
            {/* Console Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2 text-xs text-[#00f3ff] font-bold">
                <Terminal size={16} />
                <span>[SHADER_SNIPPET_VIEWER]</span>
              </div>

              {/* Tabs */}
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveTab('glsl')}
                  className={`text-[10px] px-2.5 py-1 rounded border ${
                    activeTab === 'glsl' 
                      ? 'bg-[#00f3ff]/20 border-[#00f3ff] text-[#00f3ff]' 
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  GLSL
                </button>
                <button
                  onClick={() => setActiveTab('react')}
                  className={`text-[10px] px-2.5 py-1 rounded border ${
                    activeTab === 'react' 
                      ? 'bg-[#00f3ff]/20 border-[#00f3ff] text-[#00f3ff]' 
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  React Hook
                </button>
              </div>
            </div>

            {/* Code Snippet Box */}
            <pre className="text-xs text-emerald-400 font-mono bg-black/60 p-4 rounded-lg overflow-x-auto border border-slate-800/80 leading-relaxed">
              <code>{codeSnippets[activeTab]}</code>
            </pre>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 size={12} />
              <span>Compilation Successful</span>
            </span>
            <span>GPU Accelerated</span>
          </div>
        </div>

      </div>
    </section>
  );
}
