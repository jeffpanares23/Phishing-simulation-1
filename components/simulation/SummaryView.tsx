
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, RefreshCcw, BadgeCheck, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/Button';
import { GameState } from '../../types';
import confetti from 'canvas-confetti';

export const SummaryView: React.FC<{ state: GameState; onRestart: () => void }> = ({ state, onRestart }) => {
  const rawPercentage = (state.score / (state.totalSteps * 100)) * 100;
  const percentage = Math.round(rawPercentage);
  const passed = percentage >= 80;

  useEffect(() => {
    if (passed) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#800000', '#C5A059']
      });
    }
  }, [passed]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-3xl mx-auto py-8 md:py-12 px-4">
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className={`p-6 md:p-8 rounded-full mb-6 md:mb-8 border-2 md:border-4 bg-white shadow-xl ${passed ? 'border-[#C5A059] text-[#C5A059]' : 'border-red-600 text-red-600'}`}
      >
        {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
        {passed ? <Trophy className="w-12 h-12 md:w-20 md:h-20" /> : <AlertTriangle className="w-12 h-12 md:w-20 md:h-20" />}
      </motion.div>

      <h1 className="text-3xl md:text-5xl font-black text-[#800000] mb-2 font-['Poppins'] uppercase tracking-tight">
        Simulation {passed ? 'Passed' : 'Failed'}
      </h1>
      <p className="text-base md:text-xl text-slate-500 mb-8 md:mb-10 font-['Poppins']">
        Phishing Defense Validation Summary
      </p>

      <div className="bg-white p-6 md:p-10 rounded-2xl border border-slate-200 shadow-lg w-full mb-8 md:mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          <div className="pb-6 sm:pb-0 sm:px-4">
            <span className="text-[10px] md:text-xs font-bold uppercase text-slate-400 tracking-widest mb-1 block font-['Poppins']">Efficiency Score</span>
            <span className="text-4xl md:text-6xl font-black text-[#800000] font-['Poppins'] block truncate">
              {percentage}%
            </span>
          </div>
          <div className="pt-6 sm:pt-0 sm:px-4">
            <span className="text-[10px] md:text-xs font-bold uppercase text-slate-400 tracking-widest mb-1 block font-['Poppins']">Total Points</span>
            <span className="text-4xl md:text-6xl font-black text-[#C5A059] font-['Poppins'] block truncate">
              {state.score}
            </span>
          </div>
        </div>
        
        <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-slate-50 flex justify-center">
          {passed ? (
            <div className="flex items-center gap-2 text-xs md:text-sm text-green-700 font-bold bg-green-50 px-4 md:px-6 py-2 md:py-3 rounded-full border border-green-200 font-['Poppins']">
              {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
              <BadgeCheck className="w-[18px] h-[18px] md:w-5 md:h-5" /> Certified Phishing Defender
            </div>
          ) : (
             <div className="text-xs md:text-sm text-red-700 font-bold bg-red-50 px-4 md:px-6 py-2 md:py-3 rounded-full border border-red-200 font-['Poppins'] text-center">
               Remediation Training Recommended
            </div>
          )}
        </div>
      </div>

      <Button onClick={onRestart} variant="secondary" className="w-full sm:w-auto px-10 md:px-12 py-3 md:py-4 gap-3 text-base md:text-lg font-['Poppins']">
        {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
        <RefreshCcw className="w-[18px] h-[18px] md:w-5 md:h-5" /> Restart Simulation
      </Button>
    </div>
  );
};
