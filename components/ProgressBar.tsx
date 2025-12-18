import React from 'react';
import { Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { GameState } from '../types';

interface Props {
  gameState: GameState;
}

export const ProgressBar: React.FC<Props> = ({ gameState }) => {
  const progress = (gameState.currentLevel / gameState.maxLevel) * 100;

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm font-['Poppins']">
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-2 md:py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 md:gap-4">
           <span className="font-extrabold text-sm md:text-xl text-[#800000] tracking-tight">
             Level {gameState.currentLevel} / {gameState.maxLevel}
           </span>
        </div>
        
        <div className="flex items-center gap-2 text-[#C5A059] font-bold">
           <Trophy size={16} className="md:w-[18px] md:h-[18px]" />
           <motion.span 
             key={gameState.score}
             initial={{ scale: 1.5, color: "#C5A059" }}
             animate={{ scale: 1, color: "#800000" }}
             transition={{ type: "spring", stiffness: 300, damping: 15 }}
             className="text-xs md:text-sm font-semibold"
           >
              {gameState.score} PTS
           </motion.span>
        </div>
      </div>
      
      {/* Progress Line - Gold */}
      <div className="w-full bg-slate-100 h-1">
        <div 
          className="bg-[#C5A059] h-1 transition-all duration-700 ease-out" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};