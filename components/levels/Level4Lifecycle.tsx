import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scissors, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/Button';
import { LevelProps } from '../../types';
import { LIFECYCLE_STEPS } from '../../constants';

export const Level4Lifecycle: React.FC<LevelProps> = ({ onNext, setGameState }) => {
  const [result, setResult] = useState<'win' | 'lose' | null>(null);

  const handleStepClick = (stepId: number, isSafe: boolean) => {
    if (result) return;

    if (isSafe) {
      setResult('win');
      setGameState(prev => ({ ...prev, score: prev.score + 100 }));
    } else {
      setResult('lose');
      setGameState(prev => ({ ...prev, score: Math.max(0, prev.score - 20) }));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 w-full max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl text-[#800000] uppercase mb-2">Break the Kill Chain</h2>
        <p className="text-slate-500 font-light">Identify the earliest opportunity to neutralize the threat.</p>
      </div>

      <div className="flex flex-wrap md:flex-nowrap gap-0 items-center justify-center w-full">
        {LIFECYCLE_STEPS.map((step, index) => (
          <React.Fragment key={step.id}>
            <motion.div
              whileHover={{ y: -5 }}
              onClick={() => handleStepClick(step.id, step.safe)}
              className={`
                relative p-4 rounded-sm border cursor-pointer w-36 h-36 flex flex-col items-center justify-center text-center transition-all duration-300
                ${result 
                  ? (step.safe ? 'border-green-600 bg-green-50' : 'border-red-600 bg-red-50')
                  : 'bg-white border-slate-200 hover:border-[#C5A059] shadow-sm hover:shadow-md'
                }
              `}
            >
              <div className="text-3xl font-['Bebas_Neue'] text-[#800000] mb-2">{step.id}</div>
              <div className="text-sm font-semibold text-slate-700">{step.label}</div>
              
              {/* Scissors icon overlay */}
              {!result && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 bg-white/90 transition-opacity">
                  <Scissors className="text-[#800000]" size={28} />
                </div>
              )}
            </motion.div>
            
            {index < LIFECYCLE_STEPS.length - 1 && (
              <div className="hidden md:block w-12 h-[1px] bg-[#C5A059]" />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-16 h-24 flex flex-col items-center">
        {result === 'win' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h3 className="text-green-700 text-xl font-bold mb-2 uppercase tracking-wide">Threat Neutralized (+100 PTS)</h3>
            <p className="text-slate-600 mb-6 text-sm">You disrupted the chain effectively.</p>
            <Button onClick={onNext} variant="primary">Proceed</Button>
          </motion.div>
        )}
        
        {result === 'lose' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h3 className="text-red-700 text-xl font-bold mb-2 flex items-center gap-2 justify-center uppercase tracking-wide">
              <AlertTriangle size={20}/> Breach Successful
            </h3>
            <p className="text-slate-600 mb-6 text-sm">Engagement occurred. The chain must be broken earlier.</p>
            <Button onClick={() => setResult(null)} variant="secondary">Retry Simulation</Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};