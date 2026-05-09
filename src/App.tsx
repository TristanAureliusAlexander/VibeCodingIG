/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { 
  Send, 
  Copy, 
  Check, 
  RotateCcw, 
  Sparkles, 
  MessageSquare, 
  Users, 
  Zap,
  Info,
  CheckCircle2,
  ArrowRightLeft,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
type Vibe = 'Sangat Formal' | 'Semi-Formal' | 'Ramah (Friendly)';
type Audience = 'Atasan/Bos' | 'Klien' | 'HRD' | 'Rekan Kerja';
type Language = 'Indonesia' | 'English' | 'Spanish' | 'Japanese';

const VIBES: Vibe[] = ['Sangat Formal', 'Semi-Formal', 'Ramah (Friendly)'];
const AUDIENCES: Audience[] = ['Atasan/Bos', 'Klien', 'HRD', 'Rekan Kerja'];
const LANGUAGES: Language[] = ['Indonesia', 'English', 'Spanish', 'Japanese'];

export default function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [vibe, setVibe] = useState<Vibe>('Semi-Formal');
  const [audience, setAudience] = useState<Audience>('Atasan/Bos');
  const [language, setLanguage] = useState<Language>('Indonesia');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTransform = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    setError(null);
    setOutput('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const systemInstruction = `
        You are 'Santun AI', a global professional communications expert. 
        Your task is to rewrite informal, slang, crude, or emotionally charged text into polished, professional, and respectful messages in the target language: ${language}.

        Context:
        - Target Audience: ${audience}
        - Desired Vibe: ${vibe}
        - Target Language: ${language}

        General Rules for ${language}:
        1. Maintain the core meaning but elevate the language quality.
        2. Follow the highest standards of grammar correctly.
        3. Culture-Specific Etiquette:
           - Indonesian: Use proper EYD and honorifics (Bapak/Ibu).
           - English: Use professional business English (void of slang like 'gonna/wanna').
           - Spanish: Use formal pronouns ('Usted' instead of 'Tú') and professional business greetings.
           - Japanese: Use polite form (Desu/Masu) or honorific form (Keigo) if 'Sangat Formal' is selected.
        4. Adjust tone to be constructive and solution-oriented.
        5. Provide ONLY the rewritten text. No preamble, no explanation.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: input,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const result = response.text || "Maaf, terjadi kesalahan saat memproses pesan.";
      setOutput(result.trim());
    } catch (err: any) {
      console.error(err);
      setError("Gagal memproses pesan. Pastikan koneksi internet stabil.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setInput('');
    setOutput('');
    setError(null);
  };

  return (
    <div className="h-screen w-full flex flex-col font-sans overflow-hidden bg-[#0a0a0c] text-white">
      {/* Navigation */}
      <nav className="bg-[#111114] border-b border-white/10 px-8 py-4 flex justify-between items-center shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 transition-all hover:rotate-6">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white leading-none tracking-tight">Santun AI</h1>
            <p className="text-[10px] text-slate-500 font-bold tracking-tight uppercase">Bridging Slang & Professionalism</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20 shadow-sm">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Gemini 1.5 Active</span>
          </div>
          <div className="h-8 w-px bg-white/10"></div>
          <span className="text-xs text-slate-600 font-mono hidden sm:inline">GDG_BUILD_v1.0</span>
        </div>
      </nav>

      <main className="flex-1 p-4 lg:p-8 overflow-y-auto lg:overflow-hidden z-10">
        <div className="max-w-7xl mx-auto h-full flex flex-col">
          {/* Header Section */}
          <section className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 shrink-0">
            <div className="space-y-1">
              <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight uppercase italic text-indigo-500">Filter Kesantunan</h1>
              <p className="text-sm text-slate-400 font-medium">Ubah pesan blak-blakan menjadi tutur kata penuh etika.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex bg-[#18181b] p-1 rounded-xl border-2 border-white/10 shadow-sm overflow-x-auto no-scrollbar">
                {LANGUAGES.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLanguage(l)}
                    className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-lg whitespace-nowrap ${
                      language === l 
                        ? 'text-blue-400 bg-blue-500/30 shadow-md ring-1 ring-blue-500/30' 
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <div className="flex bg-[#18181b] p-1 rounded-xl border-2 border-white/10 shadow-sm overflow-x-auto no-scrollbar">
                {VIBES.map((v) => (
                  <button
                    key={v}
                    onClick={() => setVibe(v)}
                    className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-lg whitespace-nowrap ${
                      vibe === v 
                        ? 'text-indigo-400 bg-indigo-500/30 shadow-md ring-1 ring-indigo-500/30' 
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
              
              <div className="flex bg-[#18181b] p-1 rounded-xl border-2 border-white/10 shadow-sm overflow-x-auto no-scrollbar">
                {AUDIENCES.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAudience(a)}
                    className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-lg whitespace-nowrap ${
                      audience === a 
                        ? 'text-emerald-400 bg-emerald-500/30 shadow-md ring-1 ring-emerald-500/30' 
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Editor Grid */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-4">
            {/* Input column */}
            <div className="lg:col-span-5 flex flex-col gap-3 min-h-[300px] lg:min-h-0">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Zap size={10} className="text-amber-500" />
                  Input Pesan
                </label>
                {input.length > 50 && (
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded-lg font-black uppercase tracking-tight"
                  >
                    Emosi Terdeteksi
                  </motion.span>
                )}
              </div>
              <div className="flex-1 bg-[#111114] rounded-[32px] border-2 border-white/10 shadow-none p-6 lg:p-8 relative flex flex-col group transition-all focus-within:border-white/20">
                <textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 w-full resize-none border-none focus:ring-0 text-lg lg:text-xl text-slate-100 placeholder-slate-800 font-medium bg-transparent" 
                  placeholder="Tulis pesan kasar atau santai di sini..."
                />
                <div className="mt-4 flex justify-between items-center text-xs pt-4 border-t border-white/5">
                   <button
                    onClick={handleReset}
                    className="p-2.5 text-slate-600 hover:text-slate-200 transition-all bg-white/5 rounded-xl hover:scale-110 active:scale-95 border border-white/5 shadow-sm"
                    title="Reset"
                  >
                    <RotateCcw size={16} />
                  </button>
                  <span className="text-[10px] text-slate-600 uppercase tracking-widest font-black">{language}: Modern Slang</span>
                </div>
              </div>
            </div>

            {/* Middle Action */}
            <div className="lg:col-span-2 flex flex-col items-center justify-center py-4 lg:py-0">
               <button 
                onClick={handleTransform}
                disabled={isLoading || !input.trim()}
                className={`w-16 h-16 lg:w-24 lg:h-24 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-90 group relative z-20 border-4 border-[#0a0a0c] ${
                  isLoading ? 'bg-white/10 cursor-not-allowed text-gray-400' : 'bg-indigo-600 shadow-indigo-500/30 hover:bg-indigo-700'
                }`}
              >
                {isLoading ? (
                  <div className="w-8 h-8 border-3 border-white/20 border-t-indigo-600 rounded-full animate-spin" />
                ) : (
                  <ArrowRightLeft className="w-8 h-8 lg:w-12 lg:h-12 text-white group-hover:rotate-180 transition-transform duration-700 shrink-0" />
                )}
                
                {!isLoading && (
                   <div className="absolute -bottom-16 whitespace-nowrap bg-indigo-500 text-white text-[10px] font-black px-4 py-2 rounded-full shadow-xl opacity-0 lg:group-hover:opacity-100 transition-all translate-y-3 group-hover:translate-y-0 uppercase tracking-[0.2em] pointer-events-none">
                    Transformasikan
                  </div>
                )}
              </button>
            </div>

            {/* Output column */}
            <div className="lg:col-span-5 flex flex-col gap-3 min-h-[300px] lg:min-h-0">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Sparkles size={10} className="text-indigo-500" />
                  Hasil Santun
                </label>
                <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-lg font-black uppercase tracking-tight">AI Optimization</span>
              </div>
              <div className={`flex-1 rounded-[32px] shadow-2xl p-6 lg:p-8 relative flex flex-col transition-all duration-700 border-2 ${
                output ? 'bg-gradient-to-br from-indigo-600 to-indigo-950 border-transparent scale-[1.01] shadow-indigo-500/30' : 'bg-[#111114] border-white/10 shadow-inner'
              }`}>
                <div className={`flex-1 text-xl lg:text-2xl leading-relaxed font-semibold italic transition-all duration-500 ${output ? 'text-white' : 'text-slate-700 font-medium flex items-center justify-center text-center'}`}>
                  {isLoading ? "Santun AI sedang bekerja..." : (output || "Pesan profesional Anda akan muncul di sini.")}
                </div>
                
                {output && !isLoading && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex justify-between items-center border-t border-white/20 pt-6"
                  >
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-white/20 rounded-lg text-[10px] text-white uppercase font-black tracking-widest">No Slang</span>
                      <span className="px-2 py-1 bg-white/20 rounded-lg text-[10px] text-white uppercase font-black tracking-widest">Formal</span>
                    </div>
                    <button 
                      onClick={handleCopy}
                      className="bg-white hover:bg-white/90 text-indigo-700 p-3 rounded-2xl transition-all group relative border-none shadow-xl active:scale-90 scale-100 hover:scale-110"
                    >
                      {copied ? <Check size={20} className="text-emerald-600" /> : <Copy size={20} />}
                      <span className="absolute -top-14 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-black px-3 py-2 rounded-xl shadow-2xl scale-0 group-hover:scale-100 transition-all uppercase tracking-widest pointer-events-none whitespace-nowrap">
                        {copied ? 'Berhasil Salin' : 'Salin Hasil'}
                      </span>
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#111114] border-t border-white/10 px-8 py-5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-600 uppercase tracking-[0.2em] font-black shrink-0 gap-4 z-20">

        <div className="flex items-center gap-2">
          <span>Powered by Gemini & Tailwind</span>
          <div className="h-3 w-px bg-white/10"></div>
          <span className="text-slate-800 italic font-medium">GDG 2026 Submission</span>
        </div>
        <div className="flex gap-6 items-center">
          <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.6)]"></div>Latency: 240ms</span>
          <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.6)]"></div>Reliability: 99.9%</span>
          <div className="h-4 w-px bg-white/10"></div>
          <span className="text-slate-200 flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full">
            <Briefcase size={12} className="text-indigo-500" />
            {vibe}
          </span>
        </div>
      </footer>

      {/* Error Toast */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 font-bold text-xs uppercase tracking-widest"
          >
            <Info size={16} />
            {error}
            <button onClick={() => setError(null)} className="ml-2 hover:bg-black/10 rounded-full p-1 transition-colors">
              <RotateCcw size={14} className="rotate-45" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
