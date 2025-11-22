
import React from 'react';
import { FULL_COLLECTION, GAME_RULES } from '../constants';
import ThreeDCard from './ThreeDCard';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 20 } }
  };

  return (
    <section id="features" className="py-16 md:py-24 bg-black relative overflow-hidden scroll-mt-28">
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-rift-950 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-rift-950 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Rules Summary Section */}
        <div className="mb-24 md:mb-32 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-serif tracking-tight">
               Tóm Tắt Luật Chơi <span className="text-amber-500">RIFTBOUND</span>
             </h2>
             <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {GAME_RULES.map((rule, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-rift-900/40 border border-amber-900/20 p-6 rounded-xl hover:bg-rift-900/60 hover:border-amber-500/30 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-rift-950 rounded-lg border border-white/5 group-hover:border-amber-500/30 group-hover:text-amber-400 transition-colors shadow-inner">
                    {rule.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-200 mb-2 group-hover:text-amber-500 transition-colors">{rule.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{rule.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Card Gallery Section */}
        <div id="cards" className="relative scroll-mt-28">
           <div className="flex flex-col items-center mb-12 md:mb-16 px-4 text-center">
             <motion.h3 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6 }}
               className="text-3xl md:text-4xl font-bold text-white mb-2 font-serif"
             >
               Bộ Sưu Tập Mới Nhất
             </motion.h3>
             <motion.p 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="text-gray-500 font-medium text-sm md:text-base"
             >
               Hiển thị {FULL_COLLECTION.length} thẻ bài đặc biệt từ bộ cơ bản
             </motion.p>
           </div>
           
           {/* Grid Layout */}
           <motion.div 
             variants={container}
             initial="hidden"
             whileInView="show"
             viewport={{ once: true, margin: "-50px" }}
             className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-8 justify-items-center"
           >
             {FULL_COLLECTION.map((card) => (
               <motion.div
                key={card.id}
                variants={item}
                className="w-full"
               >
                 <ThreeDCard data={card} variant="full-art" />
               </motion.div>
             ))}
           </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Features;
