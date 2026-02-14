import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { REPO_STATS } from '../constants';
import { GitCommit, Activity, PhoneOff, Clock, AlertTriangle } from 'lucide-react';

interface ConnectionRepoProps {
  onNext: () => void;
}

const ConnectionRepo: React.FC<ConnectionRepoProps> = ({ onNext }) => {
  // Audio
  const [popSound] = useState(new Audio("https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3"));

  const handleNext = () => {
    try {
      popSound.currentTime = 0;
      popSound.play().catch(e => console.error(e));
    } catch (e) { }
    onNext();
  };

  // Generate grid items
  const generateGrid = (count: number, intensity: 'high' | 'med' | 'low') => {
    return Array.from({ length: count }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: i * 0.01 }}
        className={`w-3 h-3 rounded-sm ${intensity === 'high'
          ? 'bg-green-600'
          : intensity === 'med'
            ? (Math.random() > 0.5 ? 'bg-green-400' : 'bg-green-200')
            : (Math.random() > 0.8 ? 'bg-green-200' : 'bg-gray-100')
          }`}
      />
    ));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 z-20 relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl w-full max-w-lg border border-gray-200"
      >
        <div className="flex items-center gap-2 mb-6 border-b pb-4">
          <GitCommit className="text-pink-500" />
          <h2 className="font-mono font-bold text-gray-800 text-sm md:text-base">repo/lucy-brainwashing-giovanni</h2>
        </div>

        {/* Monthly Breakdowns */}
        <div className="space-y-8 mb-4">
          {/* December */}
          <div className="relative">
            <div className="flex justify-between items-end mb-1">
              <span className="text-xs font-mono text-gray-500">December (High Traffic)</span>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
              {generateGrid(40, 'high')}
            </div>
            <div className="bg-green-50 p-3 rounded-lg border border-green-100">
              <p className="text-[10px] text-gray-500 font-mono mb-1">{REPO_STATS.DEC.status}</p>
              <p className="text-xs text-green-700 font-bold font-mono flex items-center gap-1">
                <Clock size={12} /> {REPO_STATS.DEC.cost}
              </p>
            </div>
          </div>

          {/* January */}
          <div className="relative">
            <div className="flex justify-between items-end mb-1">
              <span className="text-xs font-mono text-gray-500">January (Patching...)</span>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
              {generateGrid(40, 'med')}
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100">
              <p className="text-[10px] text-gray-500 font-mono mb-1">{REPO_STATS.JAN.status}</p>
              <p className="text-xs text-yellow-700 font-bold font-mono flex items-center gap-1">
                <Activity size={12} /> {REPO_STATS.JAN.cost}
              </p>
            </div>
          </div>

          {/* February */}
          <div className="relative">
            <div className="flex justify-between items-end mb-1">
              <span className="text-xs font-mono text-gray-500">February (System Failure)</span>
            </div>
            <div className="flex flex-wrap gap-1 mb-2">
              {generateGrid(40, 'low')}
            </div>
            <div className="bg-red-50 p-3 rounded-lg border border-red-100">
              <p className="text-[10px] text-gray-500 font-mono mb-1 flex items-center gap-1">
                <PhoneOff size={10} /> {REPO_STATS.FEB.status}
              </p>
              <p className="text-xs text-red-700 font-bold font-mono flex items-center gap-1 animate-pulse">
                <AlertTriangle size={12} /> {REPO_STATS.FEB.cost}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleNext}
          className="w-full mt-4 bg-gray-900 hover:bg-black text-white font-mono py-3 px-4 rounded-lg transition-colors shadow-lg text-sm flex items-center justify-center gap-2 group"
        >
          This is what i think of your personality now
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </button>

      </motion.div>
    </div>
  );
};

export default ConnectionRepo;