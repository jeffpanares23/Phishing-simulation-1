import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { LevelProps } from '../../types';

export const Level8Scenarios: React.FC<LevelProps> = ({ onNext, setGameState }) => {
  const [answered, setAnswered] = useState(false);

  const handleChoice = (isCorrect: boolean) => {
    setAnswered(true);
    if (isCorrect) {
      setGameState(prev => ({ ...prev, score: prev.score + 100 }));
    } else {
      setGameState(prev => ({ ...prev, score: Math.max(0, prev.score - 50) }));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto p-8">
      <h2 className="text-4xl font-bold mb-10 text-[#800000] uppercase">Scenario: Critical Decision</h2>

      <div className="bg-white p-10 rounded-md border-l-4 border-[#C5A059] shadow-lg mb-12 w-full">
        <p className="text-xl text-slate-800 font-medium leading-relaxed">
          "You receive an email from 'HR' with an attachment named 
          <span className="text-[#800000] font-mono mx-2 bg-red-50 px-2 py-1 rounded">Salary_Changes_2024.pdf.exe</span>. 
          The email body is otherwise blank."
        </p>
      </div>

      {!answered ? (
        <div className="grid md:grid-cols-2 gap-8 w-full">
          <Button 
            onClick={() => handleChoice(false)} 
            className="h-auto py-8 text-lg flex flex-col gap-2 items-center text-center bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
          >
            <span className="font-bold text-[#800000] uppercase text-sm tracking-widest">Option A</span>
            Open attachment to review contents
          </Button>
          <Button 
            onClick={() => handleChoice(true)} 
            className="h-auto py-8 text-lg flex flex-col gap-2 items-center text-center bg-[#800000] hover:bg-[#600000] text-white border-[#800000] shadow-xl"
          >
             <span className="font-bold text-[#C5A059] uppercase text-sm tracking-widest">Option B</span>
            Report via Security Channel & Delete
          </Button>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center w-full max-w-2xl"
        >
          <div className="bg-slate-50 p-8 rounded-md mb-8 border border-slate-200">
             <h3 className="text-2xl font-bold text-[#800000] mb-4 uppercase">Protocol Advisory</h3>
             <p className="text-slate-600 leading-relaxed">
               Double extensions (e.g., <span className="font-mono text-red-700">.pdf.exe</span>) are a definitive indicator of malicious executables. Standard procedure requires out-of-band verification with the alleged sender.
             </p>
          </div>
          <Button onClick={onNext} className="px-16 py-4" variant="primary">Final Assessment</Button>
        </motion.div>
      )}
    </div>
  );
};