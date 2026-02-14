import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONALITY_TRAITS, IMAGES } from '../constants';
import { Sparkles, Zap } from 'lucide-react';

interface LucyAlgoProps {
  onNext: () => void;
}

const LucyAlgo: React.FC<LucyAlgoProps> = ({ onNext }) => {
  // Audio
  const [popSound] = useState(new Audio("https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3"));

  const handleNext = () => {
    try {
      popSound.currentTime = 0;
      popSound.play().catch(e => console.error(e));
    } catch (e) { }
    onNext();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 z-20 relative">
      <motion.div className="mb-6 bg-black/80 backdrop-blur text-white px-6 py-2 rounded-full flex items-center gap-2 shadow-xl border border-white/20">
        <Sparkles className="text-yellow-400" size={18} />
        <span className="font-bold text-sm tracking-widest">L.U.C.Y ALGORITHM v2.0</span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        {PERSONALITY_TRAITS.map((trait, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.2, type: "spring" }}
            className={`p-6 rounded-3xl shadow-xl text-white relative overflow-hidden ${trait.color}`}
          >
            {/* Background Texture */}
            <div className="absolute -right-4 -bottom-4 opacity-20 transform rotate-12">
              <Zap size={100} />
            </div>

            <h3 className="text-2xl font-black uppercase mb-1">{trait.title}</h3>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-5xl font-hand">{trait.percentage}%</span>
            </div>
            <p className="font-medium opacity-90 border-t border-white/30 pt-2 text-sm">{trait.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="text-2xl md:text-3xl font-hand text-val-dark text-center my-8 max-w-2xl leading-relaxed px-4 drop-shadow-sm"
      >
        So many red flags, i should have known better, but you still got in my fucking heaaaddd ahahha no entiendooo 🚩😭
      </motion.h2>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={handleNext}
        className="bg-white text-black font-black py-4 px-10 rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center gap-2"
      >
        Get your Gifts 🎁
      </motion.button>
    </div>
  );
};

export default LucyAlgo;