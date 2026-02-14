import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FLOWERS = ['🌸', '🌹', '🌻', '🌷', '🌺', '🌼', '💐', '🪷', '🥀'];

const Flowers: React.FC = () => {
  const [flowers, setFlowers] = useState<{ id: number; x: number; delay: number; scale: number; type: string }[]>([]);

  useEffect(() => {
    // Increased count to 30 for more flowers
    const newFlowers = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 20,
      scale: Math.random() * 0.6 + 0.6,
      type: FLOWERS[Math.floor(Math.random() * FLOWERS.length)],
    }));
    setFlowers(newFlowers);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {flowers.map((flower) => (
        <motion.div
          key={flower.id}
          initial={{ y: '110vh', x: `${flower.x}vw`, opacity: 0, rotate: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 1, 1, 0],
            rotate: [0, 45, -45, 90],
            x: [`${flower.x}vw`, `${flower.x + (Math.random() * 10 - 5)}vw`],
          }}
          transition={{
            duration: 15 + Math.random() * 15,
            repeat: Infinity,
            delay: flower.delay,
            ease: "linear"
          }}
          className="absolute"
          style={{ fontSize: `${flower.scale * 2}rem` }}
        >
          {flower.type}
        </motion.div>
      ))}
    </div>
  );
};

export default Flowers;