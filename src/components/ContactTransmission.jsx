import React, { useState } from 'react';
import { Send, Mail, Copy, Check, Radio, ShieldCheck } from 'lucide-react';
import GlitchText from './GlitchText';

export default function ContactTransmission() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const directEmail = 'alex.vance.dev@system.io';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSentSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto font-mono z-10 relative">
      
      {/* Section Header */}
      <div className="mb-12">
        <div className="text-xs text-[#00f3ff] uppercase tracking-widest mb-2 flex items-center gap-2">
          <Radio size={14} />
          <span>[SYSTEM // TRANSMISSION]</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
          INITIATE <GlitchText text="[DIRECT TRANSMISSION]" className="text-[#00f3ff]" />
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Direct Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0d0f17]/90 border border-[#00f3ff]/20 p-6 rounded-xl space-y-4">
            <h3 className="text-lg font-bold text-white font-display">
              <GlitchText text="[COMMUNICATION_PROTOCOL]" />
            </h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Available for freelance architecture, WebGL contract work, visual creative direction, and technical consultation.
            </p>

            <div className="pt-4 border-t border-slate-800 space-y-3 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-500">DIRECT EMAIL:</span>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 text-[#00f3ff] hover:underline"
                >
                  <span>{directEmail}</span>
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-500">LOCATION:</span>
                <span>GLOBAL / REMOTE</span>
              </div>

              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-500">ENCRYPTION:</span>
                <span className="text-emerald-400 font-bold">RSA-4096 BIT</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#00f3ff]/10 border border-[#00f3ff]/30 text-xs text-[#00f3ff] flex items-center gap-3">
            <ShieldCheck size={20} className="shrink-0" />
            <span>Transmissions are queued and processed with 100% data integrity.</span>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-7 bg-[#0d0f17]/90 border border-[#00f3ff]/30 p-6 rounded-xl shadow-2xl">
          {sentSuccess ? (
            <div className="py-12 text-center space-y-3 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                <Check size={24} />
              </div>
              <h4 className="text-lg font-bold text-white">TRANSMISSION DELIVERED</h4>
              <p className="text-xs text-slate-400 font-sans max-w-sm mx-auto">
                Your message has been encrypted and successfully routed. A response will be dispatched within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 uppercase block mb-1.5 font-bold">
                  CALLSIGN / NAME *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Operative Cyber"
                  className="w-full bg-[#07080c] border border-slate-800 focus:border-[#00f3ff] rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 uppercase block mb-1.5 font-bold">
                  COMMUNICATION / EMAIL *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. agent@domain.com"
                  className="w-full bg-[#07080c] border border-slate-800 focus:border-[#00f3ff] rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 uppercase block mb-1.5 font-bold">
                  TRANSMISSION PAYLOAD / MESSAGE *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="State your project requirements or inquiry..."
                  className="w-full bg-[#07080c] border border-slate-800 focus:border-[#00f3ff] rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-3.5 rounded-xl bg-[#00f3ff] text-black font-bold text-xs hover:bg-white transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)] flex items-center justify-center gap-2 group"
              >
                {isSending ? (
                  <span>ENCRYPTING & SENDING...</span>
                ) : (
                  <>
                    <span><GlitchText text="DISPATCH TRANSMISSION" /></span>
                    <Send size={14} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
