import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Medal, MailWarning, Landmark, Target, Bot, Lock, ScrollText } from 'lucide-react';
import { Button } from '../ui/Button';
import { LevelProps } from '../../types';
import { TIMELINE_DATA } from '../../constants';

export const Level3Timeline: React.FC<LevelProps> = ({ onNext, setGameState, gameState }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [badgeAwarded, setBadgeAwarded] = useState(false);

  const icons = {
    MailWarning: <MailWarning size={48} />,
    Landmark: <Landmark size={48} />,
    Target: <Target size={48} />,
    Bot: <Bot size={48} />
  };

  const handleNextEra = () => {
    // Incremental Scoring: Reward user for unlocking each new era
    if (currentIndex < TIMELINE_DATA.length - 1) {
      setGameState(prev => ({ ...prev, score: prev.score + 25 }));
      setCurrentIndex(curr => curr + 1);
    } else if (!badgeAwarded) {
      setBadgeAwarded(true);
      setGameState(prev => ({
        ...prev,
        score: prev.score + 25, // Final era completion points
        badges: [...prev.badges, 'History Hacker']
      }));
    } else {
      onNext();
    }
  };

  const currentEra = TIMELINE_DATA[currentIndex];
  // @ts-ignore
  const IconComponent = icons[currentEra.icon];

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-5xl mx-auto p-8">
      <div className="text-center mb-10">
        <h2 className="text-5xl text-[#800000] uppercase mb-2">Evolution of Threats</h2>
        <div className="w-16 h-[2px] bg-[#C5A059] mx-auto"></div>
      </div>

      {/* Visual Timeline Stepper */}
      <div className="w-full max-w-2xl mb-12 relative px-4">
         {/* Connector Line */}
         <div className="absolute top-[14px] left-8 right-8 h-[2px] bg-slate-200 -z-10"></div>
         {/* Animated Progress Line */}
         <motion.div 
            className="absolute top-[14px] left-8 h-[2px] bg-[#800000] -z-10 origin-left"
            initial={{ width: "0%" }}
            animate={{ width: `${(currentIndex / (TIMELINE_DATA.length - 1)) * 100}%` }} // Simplified calculation for line width
            style={{ width: `calc(${(currentIndex / (TIMELINE_DATA.length - 1)) * 100}% - 4rem)` }} // Adjusting styling dynamically is tricky, relying on flex alignment below is safer
         ></motion.div>

         <div className="flex justify-between w-full">
            {TIMELINE_DATA.map((era, idx) => {
               const isActive = idx === currentIndex;
               const isPast = idx < currentIndex;
               const isLocked = idx > currentIndex;

               return (
                  <div key={idx} className="flex flex-col items-center gap-2 relative group">
                     <motion.div 
                        initial={false}
                        animate={{ 
                           scale: isActive ? 1.2 : 1,
                           backgroundColor: isPast || isActive ? '#800000' : '#ffffff',
                           borderColor: isPast || isActive ? '#800000' : '#cbd5e1'
                        }}
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 transition-colors duration-300`}
                     >
                        {isLocked && <Lock size={12} className="text-slate-400" />}
                        {(isPast || isActive) && <div className="w-3 h-3 bg-[#C5A059] rounded-full" />}
                     </motion.div>
                     <span className={`text-xs font-bold uppercase tracking-widest ${isActive ? 'text-[#800000]' : 'text-slate-400'}`}>
                        {era.year}
                     </span>
                  </div>
               );
            })}
         </div>
      </div>

      {/* Card Display Area */}
      <div className="relative w-full h-[450px] flex items-center justify-center mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 50, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
            className="bg-white border-t-4 border-[#800000] p-12 rounded-lg w-full max-w-xl shadow-2xl flex flex-col items-center text-center relative"
          >
            {/* Year Badge */}
            <div className="absolute -top-5 bg-[#800000] text-[#C5A059] px-6 py-2 text-xl font-['Bebas_Neue'] tracking-widest rounded shadow-md">
              {currentEra.year}
            </div>

            <div className="text-[#800000] mb-6 mt-6 p-6 bg-slate-50 rounded-full border border-slate-100 shadow-inner">
              {IconComponent}
            </div>
            
            <h3 className="text-4xl text-[#800000] mb-4 uppercase font-['Bebas_Neue'] tracking-wide">{currentEra.title}</h3>
            <p className="text-slate-600 text-lg leading-relaxed font-['Montserrat']">
              {currentEra.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="h-20 flex items-center justify-center">
        {!badgeAwarded ? (
          <Button onClick={handleNextEra} className="w-64 py-4 shadow-xl shadow-slate-200 hover:shadow-slate-300" variant="primary">
             {currentIndex < TIMELINE_DATA.length - 1 ? (
                <div className="flex flex-col items-center leading-none">
                   <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] mb-1 font-bold">New Era Unlocked</span>
                   <span className="flex items-center gap-2 text-lg">Next Era (+25 PTS) <ArrowRight size={18} /></span>
                </div>
             ) : (
                <span className="flex items-center gap-2 text-lg">Complete Timeline <Medal size={18} /></span>
             )}
          </Button>
        ) : (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-3 text-[#C5A059] font-bold text-2xl uppercase font-['Bebas_Neue'] tracking-wide p-4 bg-white border border-[#C5A059] rounded-lg shadow-lg">
              <ScrollText size={32} strokeWidth={1.5} />
              Badge Earned: History Hacker
            </div>
            <Button onClick={onNext} variant="primary" className="px-10">Return to HQ</Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};