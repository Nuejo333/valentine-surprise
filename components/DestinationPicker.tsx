import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES, DESTINATIONS } from '../constants';
import { Plane, Send, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

const DestinationPicker: React.FC = () => {
    const [step, setStep] = useState<'PICK' | 'FINAL'>('PICK');
    const [selectedDestName, setSelectedDestName] = useState('');
    const [buttonText, setButtonText] = useState('Vamos 🚀');

    // Audio for button click
    const [clickSound] = useState(new Audio("https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3"));

    // Destination Logic
    const handlePick = (id: string) => {
        // Play sound
        try {
            clickSound.currentTime = 0;
            clickSound.play().catch(e => console.error("Sound play failed", e));

            // Success TTS
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance("It's a Date!");
                utterance.rate = 1.1;
                window.speechSynthesis.speak(utterance);
            }
        } catch (e) { }

        const dest = DESTINATIONS.find(d => d.id === id);
        setSelectedDestName(dest ? dest.label : 'Somewhere');

        setStep('FINAL');
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 }
        });
    };

    const handleVamos = (e: React.MouseEvent) => {
        e.preventDefault();

        const message = `Giovanniiiiiiii bueno you won my heart! Vamos lets get the tickets to ${selectedDestName} ✈️❤️`;

        // Copy to clipboard
        navigator.clipboard.writeText(message).then(() => {
            setButtonText('Copied! Opening IG...');

            // Delay slightly so she sees "Copied" before app switch
            setTimeout(() => {
                window.open('https://ig.me/m/0xnue.jo', '_blank');
                setButtonText('Vamos 🚀'); // Reset
            }, 800);
        }).catch(() => {
            // Fallback if clipboard fails (rare on mobile)
            window.open('https://ig.me/m/0xnue.jo', '_blank');
        });
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center z-20 relative">
            <AnimatePresence mode='wait'>

                {step === 'PICK' && (
                    <motion.div
                        key="pick"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full max-w-2xl"
                    >
                        <h2 className="text-3xl font-hand text-val-dark mb-8 bg-white/50 inline-block px-4 py-2 rounded-full">
                            Choose our March Destination 🌍
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {DESTINATIONS.map((dest) => (
                                <motion.button
                                    key={dest.id}
                                    onClick={() => handlePick(dest.id)}
                                    whileHover={{ scale: 1.05, backgroundColor: '#fff' }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-white/80 backdrop-blur p-4 rounded-xl shadow-lg border-2 border-transparent hover:border-val-pink flex flex-col items-center gap-2 transition-colors"
                                >
                                    <span className="text-2xl font-bold text-gray-800">{dest.label}</span>
                                    <span className="text-sm text-gray-500 font-medium">{dest.desc}</span>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}

                {step === 'FINAL' && (
                    <motion.div
                        key="final"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white p-8 rounded-3xl shadow-2xl text-center border-4 border-val-pink max-w-md flex flex-col items-center"
                    >
                        <div className="flex justify-center mb-4">
                            <Plane className="w-16 h-16 text-blue-500 animate-bounce" />
                        </div>
                        <h1 className="text-4xl font-hand text-val-red mb-4">It's a Date! ✈️</h1>
                        <p className="text-gray-600 mb-6">
                            Pack your bags, Princess. We are going on an adventure to <strong>{selectedDestName}</strong>.
                        </p>

                        <div className="bg-gray-50 p-3 rounded-lg text-xs text-gray-500 mb-6 w-full border border-gray-200">
                            <p className="mb-1 font-bold uppercase tracking-wider">Automated Msg:</p>
                            <p className="italic">"Giovanniiiiiiii bueno you won my heart! Vamos lets get the tickets to {selectedDestName}..."</p>
                        </div>

                        <motion.button
                            onClick={handleVamos}
                            className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-10 rounded-full shadow-xl text-xl"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {buttonText === 'Vamos 🚀' ? <Send size={18} /> : <Check size={18} />} {buttonText}
                        </motion.button>
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
};

export default DestinationPicker;