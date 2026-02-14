import React, { useEffect, useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ITINERARY, KIDNAPPING_JOKES } from '../constants';
import { AlertTriangle, ArrowRight, Map, Crown } from 'lucide-react';

interface TravelMapProps {
  onNext: () => void;
}

const TravelMap: React.FC<TravelMapProps> = ({ onNext }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [popupText, setPopupText] = useState('');
  const popupTimerRef = useRef<number | null>(null);

  // Audio
  const [popSound] = useState(new Audio("https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3"));
  const [boingSound] = useState(new Audio("https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg"));

  // Generate SVG Path String from coordinates
  const pathData = useMemo(() => {
    return ITINERARY.map((point, i) =>
      `${i === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    ).join(' ');
  }, []);

  const playPop = () => {
    try {
      popSound.currentTime = 0;
      popSound.volume = 0.3;
      popSound.play().catch(e => console.error(e));
    } catch (e) { }
  };

  const playBoing = () => {
    try {
      boingSound.currentTime = 0;
      boingSound.play().catch(e => console.error(e));
    } catch (e) { }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.1;
      utterance.pitch = 1.2; // Slightly higher pitch for "cute/funny" effect
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (currentStep < ITINERARY.length) {
      const stepDuration = 2500; // Slowed down to 2.5s per step

      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        playPop(); // Sound for each step

        // Random kidnapping joke trigger
        // Don't show on first or last step
        if (Math.random() > 0.5 && currentStep > 0 && currentStep < ITINERARY.length - 1) {
          const joke = KIDNAPPING_JOKES[Math.floor(Math.random() * KIDNAPPING_JOKES.length)];
          setPopupText(joke);
          setShowPopup(true);
          playBoing(); // Funny sound
          speak("Alert!"); // TTS

          // Clear previous timer to prevent premature closing if overlapping
          if (popupTimerRef.current) {
            clearTimeout(popupTimerRef.current);
          }

          // Auto hide after 2 seconds
          popupTimerRef.current = window.setTimeout(() => {
            setShowPopup(false);
          }, 2000);
        }

      }, stepDuration);

      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  // Clean up popup timer on unmount
  useEffect(() => {
    return () => {
      if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50 relative overflow-hidden">

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 bg-white/80 backdrop-blur z-20 flex justify-between items-center shadow-sm">
        <h2 className="text-xl font-hand text-blue-900 flex items-center gap-2">
          <Map className="text-blue-500" />
          The Kidnapping Log
        </h2>
        <span className="text-xs font-mono bg-blue-100 px-2 py-1 rounded text-blue-600">
          Step {Math.min(currentStep + 1, ITINERARY.length)}/{ITINERARY.length}
        </span>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-[70vh] max-w-lg md:max-w-2xl bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] bg-amber-50 rounded-3xl border-4 border-amber-200 shadow-2xl overflow-hidden m-4">

        {/* SVG Layer for Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Background Path (Dotted) */}
          <path
            d={pathData}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="1"
            strokeDasharray="2 2"
          />

          {/* Animated Progress Path */}
          <motion.path
            d={pathData}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: currentStep / (ITINERARY.length - 1) }}
            transition={{ duration: 1, ease: "linear" }}
          />
        </svg>

        {/* Location Dots */}
        {ITINERARY.map((item, index) => (
          <motion.div
            key={index}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: index <= currentStep ? 1 : 0,
              opacity: index <= currentStep ? 1 : 0
            }}
          >
            <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2
                    ${index === currentStep ? 'bg-blue-500 border-white text-white scale-125 z-10' : 'bg-white border-blue-200 text-gray-400'}
                    transition-all duration-300
                `}>
              <span className="text-sm">{item.icon}</span>
            </div>
          </motion.div>
        ))}

        {/* Moving Avatar (Optional visual flair on top of the current point) */}
        {currentStep < ITINERARY.length && (
          <motion.div
            className="absolute text-2xl z-20 pointer-events-none"
            animate={{
              left: `${ITINERARY[Math.min(currentStep, ITINERARY.length - 1)].x}%`,
              top: `${ITINERARY[Math.min(currentStep, ITINERARY.length - 1)].y}%`
            }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            style={{ x: '-50%', y: '-50%' }}
          >
            🚗
          </motion.div>
        )}

      </div>

      {/* Bottom Info Card */}
      <div className="h-32 w-full px-6 z-20">
        <AnimatePresence mode="wait">
          {ITINERARY[currentStep] && (
            <motion.div
              key={currentStep}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="bg-white p-4 rounded-xl shadow-xl border-l-4 border-blue-500 max-w-md mx-auto"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{ITINERARY[currentStep].city}</h3>
                  <p className="text-gray-600 text-sm">{ITINERARY[currentStep].desc}</p>
                </div>
                <div className="text-3xl">{ITINERARY[currentStep].icon}</div>
              </div>
            </motion.div>
          )}

          {currentStep >= ITINERARY.length && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              onClick={onNext}
              className="w-full bg-pink-500 text-white px-4 py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2 animate-bounce border-2 border-white"
            >
              <Crown size={20} className="text-yellow-300 fill-yellow-300" />
              Passenger Princess Status Unlocked
              <ArrowRight size={20} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Kidnapping Popup (Toast) */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            key={popupText} // Force re-render animation if text changes
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, y: -20 }}
            className="fixed top-24 left-0 right-0 mx-auto z-50 bg-yellow-400 text-black font-bold p-3 rounded-xl shadow-2xl border-2 border-black max-w-[280px] text-center text-sm"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <AlertTriangle size={16} />
              <span>SYSTEM ALERT</span>
            </div>
            {popupText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TravelMap;