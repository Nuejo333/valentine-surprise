import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES, REJECTION_MESSAGES } from '../constants';

interface ValentineAskProps {
  onYes: () => void;
}

const ValentineAsk: React.FC<ValentineAskProps> = ({ onYes }) => {
  const [noCount, setNoCount] = useState(0);

  // Audio for button click
  const [clickSound] = useState(new Audio("https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3"));

  const playClickSound = () => {
    try {
      clickSound.currentTime = 0;
      clickSound.play().catch(e => console.error("Sound play failed", e));
    } catch (e) {
      console.error("Audio error", e);
    }
  };

  const localOnYes = () => {
    playClickSound();
    onYes();
  }

  const handleNoClick = () => {
    playClickSound();
    setNoCount((prev) => prev + 1);
  };

  const getNoText = () => {
    return REJECTION_MESSAGES[Math.min(noCount, REJECTION_MESSAGES.length - 1)];
  };

  const yesScale = 1 + noCount * 0.2;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center z-20 relative">
      <motion.div
        layout
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/90 backdrop-blur p-8 rounded-3xl shadow-2xl max-w-lg w-full flex flex-col items-center border-4 border-val-red"
      >
        <img
          src={IMAGES.ASKING}
          alt="Please say yes"
          className="w-48 h-48 object-contain mb-6 drop-shadow-sm"
        />

        <h1 className="text-3xl font-hand text-val-dark mb-6 leading-relaxed">
          Will you be my <br />
          Girlboss Brainrot Tornado <br />
          <span className="line-through decoration-4 decoration-black opacity-50 mx-2">Valentine</span>
          <span className="text-val-red font-black text-4xl block mt-2 animate-pulse">Sidequester? 🗡️</span>
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-4 w-full relative min-h-[100px] mt-4">
          <motion.button
            layout
            onClick={localOnYes}
            style={{ scale: yesScale }}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-10 rounded-xl shadow-lg z-20"
            whileHover={{ scale: 1.05 * yesScale }}
            whileTap={{ scale: 0.95 }}
          >
            YES! 🥺
          </motion.button>

          <AnimatePresence>
            <motion.button
              layout
              onClick={handleNoClick}
              className="bg-red-400 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg absolute right-4 md:right-10"
              initial={{ x: 0 }}
              animate={{
                x: noCount > 0 ? (noCount % 2 === 0 ? 120 : -120) : 0,
                y: noCount > 0 ? (noCount % 3 === 0 ? 100 : -100) : 0,
                rotate: noCount * 10,
                opacity: noCount > 6 ? 0 : 1
              }}
              whileHover={{
                x: (Math.random() - 0.5) * 300,
                y: (Math.random() - 0.5) * 300
              }}
            >
              {getNoText()}
            </motion.button>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default ValentineAsk;