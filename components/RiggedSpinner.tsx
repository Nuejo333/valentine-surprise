import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SPINNER_OPTIONS } from '../constants';
import { ArrowDown, Gift, Trophy, RefreshCcw, CheckCircle } from 'lucide-react';

interface RiggedSpinnerProps {
    onWin: () => void;
}

const RiggedSpinner: React.FC<RiggedSpinnerProps> = ({ onWin }) => {
    const [isSpinning, setIsSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [collectedPrizes, setCollectedPrizes] = useState<string[]>([]);
    const [lastWonPrize, setLastWonPrize] = useState<string | null>(null);

    // Audio for button click
    const [clickSound] = useState(new Audio("https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3"));
    const [boingSound] = useState(new Audio("https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg"));

    const playWinSound = () => {
        try {
            boingSound.currentTime = 0;
            boingSound.play().catch(e => console.error(e));

            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance("Jackpot!");
                utterance.rate = 1.2;
                utterance.pitch = 1.1;
                window.speechSynthesis.speak(utterance);
            }
        } catch (e) { }
    };

    const spinWheel = () => {
        if (isSpinning) return;

        // Play sound
        try {
            clickSound.currentTime = 0;
            clickSound.play().catch(e => console.error("Sound play failed", e));
        } catch (e) {
            console.error("Audio error", e);
        }

        setIsSpinning(true);
        setLastWonPrize(null);

        // Filter prizes that haven't been collected yet
        const remainingPrizes = SPINNER_OPTIONS.filter(p => !collectedPrizes.includes(p.id));

        // Determine target
        let targetId: string;

        // Logic: Win everything else first, Trip is always last
        const nonTripRemaining = remainingPrizes.filter(p => p.id !== 'trip');

        if (nonTripRemaining.length > 0) {
            // Pick a random prize from the non-trip options
            const randomPrize = nonTripRemaining[Math.floor(Math.random() * nonTripRemaining.length)];
            targetId = randomPrize.id;
        } else {
            // Only Trip remains (or logic fallback)
            targetId = 'trip';
        }

        const targetIndex = SPINNER_OPTIONS.findIndex(p => p.id === targetId);

        // Calculate Rotation
        // Segment Size
        const segmentDeg = 360 / SPINNER_OPTIONS.length;
        // We want the center of the segment to align with the Top (0deg or 360deg)
        // In CSS Conic Gradient, 0deg is Top.
        // Segment index i starts at i*segmentDeg. Center is i*segmentDeg + segmentDeg/2.
        // To bring Center to Top (0), we rotate NEGATIVE (CenterAngle).
        const centerAngle = (targetIndex * segmentDeg) + (segmentDeg / 2);

        // Add extra spins (5 full rotations) + precision alignment
        // Ensure we rotate forward (positive)
        const extraSpins = 360 * 6;

        // Calculate the exact total rotation needed to land there.
        // We need (TotalRotation % 360) to equal (360 - centerAngle).
        const currentModulo = rotation % 360;
        const targetModulo = (360 - centerAngle) % 360;

        let diff = targetModulo - currentModulo;
        if (diff < 0) diff += 360; // ensure positive forward movement

        const randomOffset = Math.random() * 10 - 5; // Small variability +/- 5deg

        const finalRotation = rotation + extraSpins + diff + randomOffset;

        setRotation(finalRotation);

        setTimeout(() => {
            setIsSpinning(false);
            setCollectedPrizes(prev => [...prev, targetId]);
            setLastWonPrize(targetId);
            playWinSound(); // Play Win Sound!

            if (targetId === 'trip') {
                confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
            } else {
                confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
            }
        }, 4000); // 4s spin duration
    };

    const currentPrizeDetails = SPINNER_OPTIONS.find(p => p.id === lastWonPrize);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 z-20 overflow-hidden bg-gradient-to-b from-blue-50 to-pink-50">
            <h2 className="text-3xl font-hand text-val-dark mb-4 text-center">Spin for your Gifts! </h2>

            {/* Collected Prizes Status */}
            <div className="flex gap-2 mb-8 bg-white/60 p-2 rounded-full backdrop-blur-sm">
                {SPINNER_OPTIONS.map(opt => (
                    <div
                        key={opt.id}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs border-2 transition-all ${collectedPrizes.includes(opt.id)
                            ? 'bg-green-100 border-green-500 opacity-100 scale-110'
                            : 'bg-gray-100 border-gray-300 opacity-50'
                            }`}
                        title={opt.label}
                    >
                        {collectedPrizes.includes(opt.id) ? <CheckCircle size={14} className="text-green-600" /> : <Gift size={14} className="text-gray-400" />}
                    </div>
                ))}
            </div>

            <div className="relative">
                {/* Pointer */}
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-30 text-val-dark drop-shadow-xl">
                    <ArrowDown size={50} strokeWidth={3} fill="currentColor" />
                </div>

                {/* Wheel */}
                <motion.div
                    className="w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-white shadow-2xl relative overflow-hidden"
                    animate={{ rotate: rotation }}
                    transition={{ duration: 4, type: "spring", stiffness: 20, damping: 10 }}
                    style={{
                        background: `conic-gradient(
                    ${SPINNER_OPTIONS[0].color} 0deg 90deg,
                    ${SPINNER_OPTIONS[1].color} 90deg 180deg,
                    ${SPINNER_OPTIONS[2].color} 180deg 270deg,
                    ${SPINNER_OPTIONS[3].color} 270deg 360deg
                )`
                    }}
                >
                    {/* Labels */}
                    {SPINNER_OPTIONS.map((opt, i) => (
                        <div
                            key={opt.id}
                            className="absolute w-full text-center font-bold text-white drop-shadow-md text-sm md:text-lg px-2 flex flex-col items-center justify-center h-full"
                            style={{
                                top: 0,
                                left: 0,
                                transform: `rotate(${i * 90 + 45}deg)`
                            }}
                        >
                            <div className="transform -translate-y-20 md:-translate-y-28 max-w-[80px]">
                                {opt.label}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Center Cap */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-inner z-20 flex items-center justify-center border-4 border-gray-100">
                    <div className="w-10 h-10 bg-val-pink/20 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-val-dark rounded-full" />
                    </div>
                </div>
            </div>

            <motion.button
                onClick={spinWheel}
                disabled={isSpinning || !!lastWonPrize}
                className="mt-12 bg-val-dark text-white font-bold py-4 px-12 rounded-full shadow-xl text-xl disabled:opacity-50 disabled:cursor-not-allowed transform transition active:scale-95 flex items-center gap-2"
                animate={!isSpinning && !lastWonPrize ? { scale: [1, 1.05, 1] } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                {isSpinning ? "Spinning..." : "SPIN IT!"}
            </motion.button>

            {/* Prize Modal */}
            <AnimatePresence>
                {lastWonPrize && currentPrizeDetails && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.5, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center relative border-4 border-val-pink"
                        >
                            {lastWonPrize === 'trip' ? (
                                <div className="flex justify-center mb-4">
                                    <Trophy size={64} className="text-yellow-400 drop-shadow-lg animate-bounce" />
                                </div>
                            ) : (
                                <div className="flex justify-center mb-4 text-4xl">
                                    🎁
                                </div>
                            )}

                            <h3 className="text-2xl font-hand font-bold text-gray-800 mb-2">
                                {lastWonPrize === 'trip' ? "JACKPOT!" : "Prize Unlocked!"}
                            </h3>
                            <p className="text-lg font-medium text-val-dark mb-6">
                                You got: {currentPrizeDetails.label}
                            </p>

                            {lastWonPrize === 'trip' ? (
                                <button
                                    onClick={onWin}
                                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:scale-105 transition-transform"
                                >
                                    Claim Grand Prize ✈️
                                </button>
                            ) : (
                                <button
                                    onClick={() => setLastWonPrize(null)}
                                    className="w-full bg-val-dark text-white font-bold py-3 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 hover:bg-pink-700 transition-colors"
                                >
                                    <RefreshCcw size={18} />
                                    Spin Again
                                </button>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RiggedSpinner;