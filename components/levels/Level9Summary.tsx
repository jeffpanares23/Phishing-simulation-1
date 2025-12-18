
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Trophy, RefreshCcw, Shield, BadgeCheck, ScrollText, Star } from 'lucide-react';
import { Button } from '../ui/Button';
import { LevelProps } from '../../types';

export const Level9Summary: React.FC<LevelProps> = ({ gameState, setGameState }) => {
  
  useEffect(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#800000', '#C5A059', '#ffffff'] // Maroon, Gold, White
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#800000', '#C5A059', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const handleRestart = () => {
    // Correcting the state update to include all required GameState properties
    // Added currentStep, totalSteps, completed, history, and started to resolve TS error
    setGameState({
      score: 0,
      currentStep: 1,
      totalSteps: 9,
      completed: false,
      started: false,
      history: [],
      badges: [],
      currentLevel: 1,
      maxLevel: 9
    });
  };

  const getBadgeIcon = (name: string) => {
    switch(name) {
        case 'History Hacker': return <ScrollText size={16} />;
        case 'Certified Defender': return <BadgeCheck size={16} />;
        default: return <Star size={16} />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center max-w-4xl mx-auto">
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="p-10 rounded-full mb-8 border-4 border-[#C5A059] bg-white shadow-xl"
      >
        <Trophy size={80} className="text-[#800000]" strokeWidth={1.5} />
      </motion.div>

      <h1 className="text-6xl font-black text-[#800000] mb-4 uppercase tracking-wide">Certification Complete</h1>
      <p className="text-2xl text-slate-600 mb-10 font-light">You have successfully demonstrated cybersecurity proficiency.</p>

      <div className="bg-white rounded-lg p-10 w-full max-w-lg border border-slate-200 shadow-2xl mb-12 transform hover:scale-105 transition-transform duration-300">
        <div className="text-slate-500 text-base font-bold uppercase tracking-widest mb-2">Final Score</div>
        <div className="text-8xl font-bold text-[#C5A059] font-['Bebas_Neue'] mb-8 drop-shadow-sm">{gameState.score}</div>

        <div className="text-left border-t border-slate-100 pt-8">
          <div className="text-slate-500 text-sm mb-4 uppercase tracking-widest font-bold">Credentials Earned</div>
          <div className="flex flex-wrap gap-4">
            {gameState.badges.length > 0 && gameState.badges.map((badge, i) => (
              <span key={i} className="bg-[#fffcf5] text-[#800000] border border-[#C5A059] px-4 py-2 rounded shadow-sm text-base font-bold flex items-center gap-3">
                {getBadgeIcon(badge)} {badge}
              </span>
            ))}
            <span className="bg-[#800000] text-white border border-[#800000] px-4 py-2 rounded shadow-md text-base font-bold flex items-center gap-3">
               <BadgeCheck size={18} /> Certified Defender
            </span>
          </div>
        </div>
      </div>

      <Button onClick={handleRestart} variant="secondary" className="gap-2 px-10 py-4 text-lg">
        <RefreshCcw size={20} /> Retake Assessment
      </Button>
    </div>
  );
};
