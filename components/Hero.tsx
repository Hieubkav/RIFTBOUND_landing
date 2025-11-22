
import React, { useRef, useState } from 'react';
import ThreeDCard from './ThreeDCard';
import { HERO_DISPLAY_CARDS } from '../constants';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { CardData } from '../types';

const Hero: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center pt-20 md:pt-0 overflow-hidden bg-rift-950 perspective-1000">
      {/* Dynamic Parallax Background Atmosphere */}
      <motion.div style={{ y: yBackground }} className="absolute inset-0 w-full h-[120%] z-0">
        {/* Void Cloud 1 */}
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-violet-900/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        {/* Void Cloud 2 */}
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-amber-900/10 rounded-full blur-[100px] animate-float"></div>
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
           {[...Array(20)].map((_, i) => (
             <motion.div
               key={i}
               className="absolute w-1 h-1 bg-amber-500/40 rounded-full"
               initial={{ 
                 x: Math.random() * 100 + "vw", 
                 y: Math.random() * 100 + "vh",
                 scale: Math.random()
               }}
               animate={{ 
                 y: [null, Math.random() * -100 + "vh"],
                 opacity: [0, 1, 0]
               }}
               transition={{ 
                 duration: Math.random() * 10 + 10,
                 repeat: Infinity,
                 ease: "linear"
               }}
             />
           ))}
        </div>
      </motion.div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col lg:flex-row gap-8 md:gap-0 items-center h-full mt-12 lg:mt-0">
        
        {/* Text Content - Left Side */}
        <motion.div 
          style={{ y: yText, opacity: opacityText }}
          className="space-y-6 text-center lg:text-left relative z-20 flex-1"
        >
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 border border-amber-500/30 rounded-full bg-amber-950/30 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.1)] mx-auto lg:mx-0"
          >
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-amber-500 animate-[pulse_2s_infinite]"></span>
            <span className="text-amber-400 text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">Riot Games Presents</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] font-serif"
          >
            Vũ Trụ <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-400 to-amber-700 animate-pulse-slow">
              Huyền Thoại
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-sm md:text-lg text-gray-300/80 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light tracking-wide"
          >
            Chào mừng đến với <strong className="text-amber-500 font-bold">Riftbound TCG</strong>. 
            Nơi chiến thuật hòa quyện cùng ma thuật đen tối. Hãy triệu hồi những vị tướng, kiểm soát chiến trường và khắc tên mình vào lịch sử.
          </motion.p>
        </motion.div>

        {/* 3D Card Stage - Right Side (The Big 3) */}
        <div className="relative w-full lg:w-1/2 h-[500px] md:h-[600px] flex items-center justify-center perspective-2000">
          
          {/* Background Elements */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute w-full h-full flex items-center justify-center pointer-events-none"
          >
             <div className="w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-gradient-to-tr from-amber-900/20 to-violet-900/20 rounded-full blur-3xl"></div>
          </motion.div>

          {/* Card 1: SETT (Left, slightly behind) */}
          <motion.div
            className="absolute left-[5%] md:left-[10%] top-[15%] z-10 w-[180px] md:w-[240px]"
            initial={{ opacity: 0, x: -100, rotateY: -30 }}
            animate={{ opacity: 1, x: 0, rotateY: -15 }}
            transition={{ duration: 1, delay: 0.5, type: "spring" }}
          >
             <motion.div
               animate={{ y: [-10, 10, -10] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
             >
               <ThreeDCard 
                 data={HERO_DISPLAY_CARDS[0]} 
                 variant="full-art"
                 activeEffect={true}
                 onClick={() => setSelectedCard(HERO_DISPLAY_CARDS[0])}
               />
             </motion.div>
          </motion.div>

          {/* Card 3: VOLIBEAR (Right, slightly behind) */}
          <motion.div
            className="absolute right-[5%] md:right-[10%] top-[15%] z-10 w-[180px] md:w-[240px]"
            initial={{ opacity: 0, x: 100, rotateY: 30 }}
            animate={{ opacity: 1, x: 0, rotateY: 15 }}
            transition={{ duration: 1, delay: 0.7, type: "spring" }}
          >
             <motion.div
               animate={{ y: [10, -10, 10] }}
               transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
             >
               <ThreeDCard 
                 data={HERO_DISPLAY_CARDS[2]} 
                 variant="full-art"
                 activeEffect={true}
                 onClick={() => setSelectedCard(HERO_DISPLAY_CARDS[2])}
               />
             </motion.div>
          </motion.div>

          {/* Card 2: YASUO (Center, Front) */}
          <motion.div
            className="absolute z-30 w-[220px] md:w-[280px]"
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, type: "spring" }}
          >
            <motion.div
               animate={{ y: [-15, 15, -15] }}
               transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
               className="shadow-[0_0_60px_rgba(245,158,11,0.4)] rounded-xl"
             >
              <ThreeDCard 
                data={HERO_DISPLAY_CARDS[1]} 
                isHero={true}
                variant="full-art"
                activeEffect={true}
                onClick={() => setSelectedCard(HERO_DISPLAY_CARDS[1])}
              />
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Inspection Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 pt-32 md:p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedCard(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              className="relative w-full max-w-4xl bg-rift-900 border border-amber-500/30 rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(217,119,6,0.2)] flex flex-col md:flex-row max-h-[80vh] md:max-h-none overflow-y-auto md:overflow-visible"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 z-50 text-gray-400 hover:text-white bg-black/50 rounded-full p-1"
                onClick={() => setSelectedCard(null)}
              >
                <X size={24} />
              </button>

              {/* Visual Side */}
              <div className="w-full md:w-1/2 p-8 flex items-center justify-center bg-gradient-to-b from-black to-rift-950 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
                <div className="w-[280px]">
                   <ThreeDCard data={selectedCard} variant="full-art" />
                </div>
              </div>

              {/* Detail Side */}
              <div className="w-full md:w-1/2 p-8 flex flex-col justify-center border-l border-white/10 bg-rift-900/50">
                <div className="mb-2">
                   <span className="px-3 py-1 rounded-full bg-amber-900/30 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest">
                     {selectedCard.type}
                   </span>
                   <span className="ml-2 text-gray-500 text-xs font-bold uppercase tracking-widest">
                     {selectedCard.faction}
                   </span>
                </div>
                
                <h2 className="text-4xl font-bold text-white mb-1 font-serif">{selectedCard.name}</h2>
                <p className="text-lg text-amber-500 italic font-serif mb-6">{selectedCard.title}</p>
                
                <div className="space-y-6">
                  <div className="bg-black/40 p-4 rounded-lg border border-white/5">
                    <h3 className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-bold">Kỹ Năng Đặc Biệt</h3>
                    <p className="text-gray-200 leading-relaxed">{selectedCard.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
