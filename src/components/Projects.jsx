import React, { useState } from 'react';
import { ExternalLink, Github, Eye, Code, Sparkles, Layers } from 'lucide-react';
import GlitchText from './GlitchText';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'AETHER_SHADER_STUDIO',
      category: 'WEBGL/SHADERS',
      desc: 'Real-time WebGL shader editor with audio-reactive visualizers, GLSL live compiling, and GPU compute node graphs.',
      tags: ['WebGL', 'GLSL', 'Three.js', 'React', 'WebAudio'],
      metrics: '60 FPS @ 4K',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      id: 2,
      title: 'CYBER_HUD_FRAMEWORK',
      category: 'SYSTEM_UI',
      desc: 'High-density futuristic UI system built for telemetry dashboards, spatial UI overlays, and tactical HUD modules.',
      tags: ['React', 'Tailwind', 'Canvas', 'TypeScript'],
      metrics: '0.02ms Latency',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      id: 3,
      title: 'NEURAL_SPATIAL_CANVAS',
      category: 'SPATIAL_APPS',
      desc: '3D node graph workspace allowing infinite spatial canvas collaboration with real-time WebSockets synchronization.',
      tags: ['Three.js', 'WebSockets', 'Zustand', 'React-Three-Fiber'],
      metrics: '10K Active Nodes',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      id: 4,
      title: 'QUANTUM_MATRIX_TERMINAL',
      category: 'SYSTEM_UI',
      desc: 'Emulated retro-futuristic terminal environment supporting custom shell scripts, ASCII shaders, and local WebAssembly binaries.',
      tags: ['Wasm', 'Rust', 'JavaScript', 'Xterm.js'],
      metrics: 'Wasm Powered',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      id: 5,
      title: 'SYNTH_WAVE_PARTICLE_ENGINE',
      category: 'WEBGL/SHADERS',
      desc: 'GPGPU particle simulation processing 500,000 particles in real-time with cursor force fields and dynamic bloom shaders.',
      tags: ['WebGL2', 'GLSL Shaders', 'Three.js'],
      metrics: '500K Particles',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      id: 6,
      title: 'CHRONO_SPATIAL_ARCHIVE',
      category: 'SPATIAL_APPS',
      desc: 'Interactive 3D timeline visualizing historical codebases, git commits, and architectural milestones in virtual space.',
      tags: ['React', 'Three.js', 'Tailwind', 'REST API'],
      metrics: 'Interactive 3D',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
      demoUrl: '#',
      githubUrl: '#'
    }
  ];

  const categories = ['ALL', 'WEBGL/SHADERS', 'SYSTEM_UI', 'SPATIAL_APPS'];

  const filteredProjects = activeCategory === 'ALL' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto font-mono z-10 relative">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="text-xs text-[#00f3ff] uppercase tracking-widest mb-2 flex items-center gap-2">
            <Layers size={14} />
            <span>[PORTFOLIO // SHOWCASE]</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
            FEATURED <GlitchText text="[PROJECTS & SHADERS]" className="text-[#00f3ff]" />
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs px-3.5 py-2 rounded-lg border transition-all ${
                activeCategory === cat
                  ? 'bg-[#00f3ff]/20 border-[#00f3ff] text-[#00f3ff] shadow-[0_0_15px_rgba(0,243,255,0.2)] font-bold'
                  : 'bg-[#0d0f17]/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <GlitchText text={cat} />
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group bg-[#0d0f17]/90 border border-[#00f3ff]/20 hover:border-[#00f3ff] rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between glitch-card-wrapper hover:shadow-[0_0_30px_rgba(0,243,255,0.15)]"
          >
            <div>
              {/* Card Image Container */}
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 group-hover:filter group-hover:contrast-125 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f17] via-transparent to-transparent opacity-80" />
                
                {/* Metric Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#07080c]/90 border border-[#00f3ff]/40 text-[#00f3ff] text-[10px] font-bold">
                  {project.metrics}
                </div>

                <div className="absolute bottom-3 left-3 text-[10px] text-slate-300 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-700">
                  {project.category}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-bold text-white group-hover:text-[#00f3ff] transition-colors">
                  <GlitchText text={project.title} />
                </h3>
                <p className="text-xs text-slate-400 font-sans line-clamp-2 leading-relaxed">
                  {project.desc}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-800/60 mt-4">
              <button
                onClick={() => setSelectedProject(project)}
                className="flex items-center gap-1.5 text-xs text-[#00f3ff] hover:underline font-semibold"
              >
                <Eye size={14} />
                <span>INSPECT SYSTEM</span>
              </button>

              <div className="flex items-center gap-2 text-slate-400">
                <a
                  href={project.githubUrl}
                  className="hover:text-white p-1 hover:bg-slate-800 rounded transition-colors"
                  title="Source Code"
                >
                  <Github size={16} />
                </a>
                <a
                  href={project.demoUrl}
                  className="hover:text-[#00f3ff] p-1 hover:bg-slate-800 rounded transition-colors"
                  title="Live Demo"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Inspection Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-[#0d0f17] border border-[#00f3ff]/40 rounded-2xl max-w-2xl w-full p-6 space-y-6 relative shadow-2xl shadow-[#00f3ff]/20">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm bg-slate-800/60 w-8 h-8 rounded-full flex items-center justify-center"
            >
              ✕
            </button>

            <div className="space-y-2">
              <span className="text-xs text-[#00f3ff] font-mono">[INSPECTION_MODE]</span>
              <h3 className="text-2xl font-bold text-white font-display">
                <GlitchText text={selectedProject.title} />
              </h3>
            </div>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-64 object-cover rounded-xl border border-slate-800"
            />

            <p className="text-slate-300 text-sm font-sans leading-relaxed">
              {selectedProject.desc}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 rounded bg-[#00f3ff]/10 text-[#00f3ff] border border-[#00f3ff]/30 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-lg bg-[#00f3ff] text-black font-bold text-xs hover:bg-white transition-colors"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
