import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft, Shield, Sparkles } from 'lucide-react';
import GlitchText from './GlitchText';

export default function InteractiveTerminal({ isOpen, onClose, onSetShapeMode, onTriggerBurst }) {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'SYSTEM_CLI v2.0.4 initialized.' },
    { type: 'system', text: 'Type "help" to view available system commands.' }
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'user', text: `> ${inputVal}` }];
    const parts = cmd.split(' ');

    switch (parts[0]) {
      case 'help':
        newHistory.push({
          type: 'response',
          text: `AVAILABLE COMMANDS:
  help           - Show command menu
  projects       - List interactive portfolio projects
  skills         - Output diagnostic capability scores
  shape [type]   - Switch geometry (icosahedron | grid | torus | particles)
  glitch         - Trigger high-frequency glitch burst
  about          - Developer bio details
  contact        - Display transmission instructions
  clear          - Clear terminal logs`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'response',
          text: `ACTIVE PROJECTS:
  1. AETHER_SHADER_STUDIO [WebGL/GLSL]
  2. CYBER_HUD_FRAMEWORK   [React/TypeScript]
  3. NEURAL_SPATIAL_CANVAS [Three.js/Spatial]
  4. QUANTUM_MATRIX_CLI   [Wasm/Rust]`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'response',
          text: `SYSTEM DIAGNOSTICS:
  Frontend Core: 98% [Optimized]
  WebGL & GLSL Shaders: 92%
  Three.js & Canvas: 95%
  GPU Performance Tuning: 94%`
        });
        break;

      case 'shape':
        if (['icosahedron', 'grid', 'torus', 'particles'].includes(parts[1])) {
          onSetShapeMode(parts[1]);
          newHistory.push({ type: 'system', text: `Background shape set to "${parts[1]}".` });
        } else {
          newHistory.push({ type: 'error', text: 'Invalid shape. Choose: icosahedron, grid, torus, particles' });
        }
        break;

      case 'glitch':
        onTriggerBurst();
        newHistory.push({ type: 'system', text: 'Glitch pulse command executed.' });
        break;

      case 'about':
        newHistory.push({
          type: 'response',
          text: 'ALEX VANCE // Creative Developer with 6+ years specializing in WebGL shaders, spatial canvas UI, and glitch art.'
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'response',
          text: 'DIRECT TRANSMISSION: alex.vance.dev@system.io | GitHub: @alexvance-dev'
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not recognized: "${cmd}". Type "help" for options.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md font-mono animate-in fade-in">
      <div className="bg-[#07080c] border border-[#00f3ff]/40 rounded-xl w-full max-w-3xl h-[500px] flex flex-col shadow-2xl shadow-[#00f3ff]/20">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#00f3ff]/20 bg-[#0d0f17]">
          <div className="flex items-center gap-2 text-xs text-[#00f3ff] font-bold">
            <TerminalIcon size={16} />
            <GlitchText text="[SYSTEM_CLI // EMULATOR]" />
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded transition-colors text-xs"
          >
            <X size={16} />
          </button>
        </div>

        {/* Terminal Output */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2 text-xs">
          {history.map((item, idx) => (
            <div key={idx}>
              {item.type === 'system' && (
                <div className="text-emerald-400 font-semibold">[SYS]: {item.text}</div>
              )}
              {item.type === 'user' && (
                <div className="text-[#00f3ff] font-bold">{item.text}</div>
              )}
              {item.type === 'response' && (
                <pre className="text-slate-300 whitespace-pre-wrap font-mono leading-relaxed bg-slate-950/60 p-2.5 rounded border border-slate-800">
                  {item.text}
                </pre>
              )}
              {item.type === 'error' && (
                <div className="text-[#ff0055] font-semibold">[ERR]: {item.text}</div>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Terminal Input Bar */}
        <form onSubmit={handleCommand} className="p-3 border-t border-[#00f3ff]/20 bg-[#0d0f17] flex items-center gap-2">
          <span className="text-[#00f3ff] font-bold text-xs">{'>'}</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type command ('help', 'projects', 'glitch', 'shape grid')..."
            className="flex-1 bg-transparent text-xs text-white focus:outline-none font-mono"
            autoFocus
          />
          <button
            type="submit"
            className="px-3 py-1 bg-[#00f3ff] text-black text-xs font-bold rounded flex items-center gap-1 hover:bg-white transition-colors"
          >
            <span>EXECUTE</span>
            <CornerDownLeft size={12} />
          </button>
        </form>
      </div>
    </div>
  );
}
