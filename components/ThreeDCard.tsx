
import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { CardData } from '../types';
import { Sparkles } from 'lucide-react';

interface ThreeDCardProps {
  data: CardData;
  className?: string;
  isHero?: boolean;
  variant?: 'default' | 'full-art';
  onClick?: () => void;
  activeEffect?: boolean;
}

const ThreeDCard: React.FC<ThreeDCardProps> = ({ 
  data, 
  className = '', 
  isHero = false,
  variant = 'default',
  onClick,
  activeEffect = false
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Ultra Smooth Physics Configuration
  const springConfig = { stiffness: 100, damping: 20, mass: 0.8 };
  
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);
  
  // Subtle 3D lift
  const scale = useSpring(isHovered ? 1.02 : 1, springConfig);
  
  // Glare Physics
  const glareX = useTransform(rotateY, [-12, 12], [0, 100]);
  const glareY = useTransform(rotateX, [12, -12], [0, 100]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      className={`relative perspective-1000 w-full aspect-[2/3] max-w-[320px] mx-auto ${className} ${onClick ? 'cursor-pointer' : ''}`} 
      style={{ zIndex: isHovered ? 50 : 1 }} 
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        ref={ref}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full relative transition-all duration-200 will-change-transform"
      >
        {/* Drop Shadow */}
        <motion.div 
          className="absolute inset-4 bg-black/80 blur-xl rounded-[2rem] -z-10"
          style={{
            transform: "translateZ(-40px)",
            opacity: isHovered ? 0.8 : 0.4
          }}
        />

        {/* ================= CARD FACE ================= */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden bg-rift-950 border border-amber-900/30 backface-hidden shadow-2xl ring-1 ring-white/10">
          
          {/* Base Texture */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay pointer-events-none z-0"></div>

          {/* Card Image */}
          <div className={`absolute ${variant === 'full-art' ? 'inset-0' : 'top-2 left-2 right-2 bottom-[42%] rounded-xl'} overflow-hidden z-10 bg-black`}>
            <img 
              src={data.imageUrl} 
              alt={data.name} 
              className="w-full h-full object-contain" 
            />
            {variant === 'default' && (
              <div className="absolute inset-0 bg-gradient-to-t from-rift-950 via-transparent to-transparent opacity-90"></div>
            )}
          </div>

          {/* Content Overlay (Default Variant) */}
          {variant === 'default' && (
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-4">
              {/* Name Badge */}
              <div className="mb-auto mt-6 mx-auto relative">
                <div className="bg-rift-950/95 border-y border-amber-500/40 px-4 py-1 backdrop-blur-md shadow-lg relative">
                   <span className="text-amber-100 font-serif font-bold text-sm md:text-lg tracking-widest uppercase text-center block drop-shadow-md">
                     {data.name}
                   </span>
                </div>
              </div>

              {/* Ability Box */}
              <div className="bg-rift-900/80 backdrop-blur-md border border-white/5 rounded-lg p-3 mb-8 relative overflow-hidden group-hover:border-amber-500/20 transition-colors">
                 <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
                 <h4 className="text-[10px] md:text-xs font-bold text-amber-500 mb-1 uppercase tracking-wider">{data.title}</h4>
                 <p className="text-[10px] md:text-xs text-gray-300 font-sans font-light leading-relaxed">{data.description}</p>
              </div>

              {/* Stats Bar */}
              <div className="absolute bottom-0 left-0 w-full h-12 bg-rift-950 border-t border-amber-900/30 flex justify-between items-center px-4">
                 {data.stats ? (
                   <>
                     <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-red-900 to-red-950 rounded border border-red-800/50 shadow-[0_0_10px_rgba(239,68,68,0.2)] transform -translate-y-2">
                        <span className="font-bold text-white text-lg drop-shadow-md">{data.stats.attack}</span>
                     </div>
                     <div className="text-[9px] text-gray-600 uppercase tracking-widest font-bold hidden md:block">{data.rarity}</div>
                     <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-900 to-blue-950 rounded border border-blue-800/50 shadow-[0_0_10px_rgba(59,130,246,0.2)] transform -translate-y-2">
                        <span className="font-bold text-white text-lg drop-shadow-md">{data.stats.health}</span>
                     </div>
                   </>
                 ) : (
                   <div className="w-full text-center text-[10px] text-amber-500/80 uppercase tracking-widest font-bold">{data.type}</div>
                 )}
              </div>
            </div>
          )}

          {/* Mana Cost */}
          {variant === 'default' && (
            <div className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-indigo-900 border border-indigo-400/50 shadow-lg flex items-center justify-center">
               <span className="font-bold text-white font-serif text-sm">{data.cost}</span>
            </div>
          )}

          {/* Region Icon */}
          {variant === 'default' && (
            <div className="absolute top-3 left-3 z-30 w-8 h-8 rounded-full bg-black/60 border border-amber-800/30 backdrop-blur-sm flex items-center justify-center">
               <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            </div>
          )}

          {/* ================= EFFECTS LAYER ================= */}
          
          {/* Holographic Foil - Dynamic */}
          <motion.div 
            className="absolute inset-0 z-40 pointer-events-none mix-blend-color-dodge"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([x, y]) => `linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.2) ${x}%, rgba(200, 200, 255, 0.3) ${x+10}%, transparent 80%)`
              ),
              opacity: isHovered ? 1 : (activeEffect ? 0.5 : 0)
            }}
          />
          
          {/* Active Sparkle/Holo Animation for Hero display */}
          {activeEffect && (
            <div className="absolute inset-0 z-30 pointer-events-none mix-blend-screen overflow-hidden rounded-2xl opacity-60">
               {/* Rotating sheen */}
               <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-45 animate-[spin-slow_4s_linear_infinite]"></div>
               {/* Sparkle noise */}
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay"></div>
               {/* Occasional glint */}
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-amber-200/10 to-transparent animate-pulse-slow"></div>
            </div>
          )}
          
          {/* Specular Sheen */}
          <motion.div 
            className="absolute inset-0 z-50 pointer-events-none mix-blend-overlay"
            style={{
              background: `linear-gradient(to bottom, rgba(255,255,255,0.1), transparent)`,
              opacity: 0.3
            }}
          />

          {/* Border Glow */}
          <div className={`absolute inset-0 rounded-2xl border z-50 pointer-events-none transition-colors duration-500 ${activeEffect ? 'border-amber-500/40' : 'border-white/5 group-hover:border-amber-500/30'}`}></div>

        </div>
      </motion.div>
    </div>
  );
};

export default ThreeDCard;
