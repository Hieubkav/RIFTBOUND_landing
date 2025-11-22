
import React, { useState } from 'react';
import { generateLore } from '../services/geminiService';
import { Scroll, RefreshCw, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const LoreGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [lore, setLore] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    const result = await generateLore(topic);
    setLore(result);
    setLoading(false);
  };

  return (
    <section id="lore" className="relative py-24 bg-black border-y border-white/5 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-violet-900/20 rounded-full blur-[120px]"></div>

      <div className="container mx-auto max-w-4xl relative z-10 px-6">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
             <Sparkles className="w-6 h-6 text-amber-500 animate-pulse mx-auto" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4 tracking-tight">Biên Niên Sử Hư Không</h2>
          <p className="text-gray-400 font-light text-lg">Thì thầm một cái tên vào Hư Không, và lắng nghe câu chuyện vọng lại.</p>
        </div>

        <div className="bg-rift-900/50 backdrop-blur-xl border border-white/10 p-1 rounded-2xl shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none"></div>
          
          <div className="bg-black/60 rounded-xl p-8">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  placeholder="Ví dụ: 'Vua Băng Giá' hoặc 'Thanh Kiếm Quỷ'" 
                  className="w-full bg-rift-950 border border-rift-700 rounded-lg px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                />
              </div>
              <button 
                onClick={handleGenerate}
                disabled={loading || !topic}
                className="bg-amber-600 hover:bg-amber-500 disabled:bg-rift-800 disabled:text-gray-500 text-black font-bold px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-amber-900/20"
              >
                {loading ? <Loader2 className="animate-spin" /> : <RefreshCw />}
                <span>Triệu Hồi</span>
              </button>
            </div>

            <div className="min-h-[180px] flex items-center justify-center border border-dashed border-white/10 rounded-xl p-8 bg-black/40 relative overflow-hidden">
              
               {/* Placeholder State */}
               {!lore && !loading && (
                 <div className="text-center text-gray-600 flex flex-col items-center transition-opacity duration-500">
                   <div className="w-16 h-16 rounded-full bg-rift-900 flex items-center justify-center mb-4 border border-rift-700">
                     <Scroll className="w-8 h-8 opacity-50" />
                   </div>
                   <p className="text-sm font-serif tracking-wide">Cuộn giấy trống trơn. Đang chờ tín hiệu.</p>
                 </div>
               )}
               
               {/* Loading State */}
               {loading && (
                 <div className="flex flex-col items-center text-amber-500">
                   <motion.div 
                     animate={{ rotate: 360 }}
                     transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                     className="w-12 h-12 border-4 border-amber-500/30 border-t-amber-500 rounded-full mb-4"
                   />
                   <p className="text-xs font-serif uppercase tracking-[0.2em] animate-pulse">Đang kết nối với Gemini AI...</p>
                 </div>
               )}

               {/* Result State */}
               {lore && !loading && (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.95 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-center relative z-10"
                 >
                   <Scroll className="w-6 h-6 text-amber-500 mx-auto mb-4" />
                   <p className="font-serif text-lg md:text-xl leading-relaxed text-gray-200 italic drop-shadow-md">
                     "{lore}"
                   </p>
                   <div className="w-12 h-1 bg-amber-500/50 mx-auto mt-6 rounded-full"></div>
                 </motion.div>
               )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoreGenerator;
