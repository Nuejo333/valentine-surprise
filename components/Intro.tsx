import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES, REJECTION_MESSAGES } from '../constants';
import { Music, Play } from 'lucide-react';

interface IntroProps {
  onComplete: () => void;
}

const Intro: React.FC<IntroProps> = ({ onComplete }) => {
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

  const handleNoClick = () => {
    playClickSound();
    setNoCount((prev) => prev + 1);
  };

  const localOnComplete = () => {
    playClickSound();
    onComplete();
  }

  const getNoText = () => {
    return REJECTION_MESSAGES[Math.min(noCount, REJECTION_MESSAGES.length - 1)];
  };

  const yesScale = 1 + noCount * 0.3;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center z-20 relative">
      {/* Music Player UI Removed */}

      <motion.div
        layout
        className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl max-w-md w-full flex flex-col items-center border-4 border-val-pink"
      >
        <img
          src={IMAGES.INTRO}
          alt="Cute Intro"
          className="w-48 h-48 object-contain mb-6 drop-shadow-sm"
        />

        <h1 className="text-3xl font-hand text-val-dark mb-2">
          The Ultimate Challenge
        </h1>

        <p className="text-gray-600 mb-8 font-medium">
          Ready to review your Euro-Side-Quest Wrapped?
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 w-full relative min-h-[100px]">
          <motion.button
            layout
            onClick={localOnComplete}
            style={{ scale: yesScale }}
            className="bg-val-red hover:bg-val-dark text-white font-bold py-3 px-8 rounded-xl shadow-lg z-20"
            whileHover={{ scale: 1.05 * yesScale }}
            whileTap={{ scale: 0.95 }}
          >
            YES 💖
          </motion.button>

          <AnimatePresence>
            <motion.button
              layout
              onClick={handleNoClick}
              className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg absolute right-0"
              initial={{ x: 0 }}
              animate={{
                x: noCount > 0 ? (noCount % 2 === 0 ? 100 : -100) : 0,
                opacity: noCount > 5 ? 0 : 1
              }}
              whileHover={{ x: (Math.random() - 0.5) * 200, y: (Math.random() - 0.5) * 200 }}
            >
              {getNoText()}
            </motion.button>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Intro;