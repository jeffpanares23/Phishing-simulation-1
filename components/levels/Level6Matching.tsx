import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Info, MousePointer2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { LevelProps, PhishingType } from '../../types';
import { MATCHING_DATA } from '../../constants';

export const Level6Matching: React.FC<LevelProps> = ({ onNext, setGameState }) => {
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [selectedDef, setSelectedDef] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [wrongShake, setWrongShake] = useState(false);
  const [shuffledTerms, setShuffledTerms] = useState<PhishingType[]>([]);
  const [shuffledDefs, setShuffledDefs] = useState<PhishingType[]>([]);

  // Shuffle logic on mount
  useEffect(() => {
    const terms = [...MATCHING_DATA].sort(() => Math.random() - 0.5);
    const defs = [...MATCHING_DATA].sort(() => Math.random() - 0.5);
    setShuffledTerms(terms);
    setShuffledDefs(defs);
  }, []);

  useEffect(() => {
    if (selectedTerm && selectedDef) {
      if (selectedTerm === selectedDef) {
        // Match found
        setSolvedIds([...solvedIds, selectedTerm]);
        setGameState(prev => ({ ...prev, score: prev.score + 50 }));
        setSelectedTerm(null);
        setSelectedDef(null);
      } else {
        // Mismatch
        setWrongShake(true);
        setTimeout(() => {
          setWrongShake(false);
          setSelectedTerm(null);
          setSelectedDef(null);
        }, 500);
      }
    }
  }, [selectedTerm, selectedDef, solvedIds, setGameState]);

  const isComplete = solvedIds.length === MATCHING_DATA.length;

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-7xl mx-auto p-6 lg:p-12">
      {/* Exercise Instruction Header */}
      <div className="text-center mb-8 w-full max-w-3xl">
        <h2 className="text-5xl text-[#800000] uppercase mb-4 font-bold">Threat Recognition</h2>
        <div className="w-20 h-1 bg-[#C5A059] mx-auto rounded-full mb-6"></div>
        
        <div className="bg-[#FFF8E7] border border-[#C5A059]/30 p-4 rounded-lg flex items-center gap-4 text-left shadow-sm">
            <div className="bg-[#C5A059] p-2 rounded text-white shrink-0">
                <Info size={20} />
            </div>
            <p className="text-slate-700 font-medium text-base">
                <strong>Matching Challenge:</strong> Select a terminology from the left, then click its correct definition on the right. Correct matches will turn gray and be locked in.
            </p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 w-full">
        {/* Terms Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-200 pb-2">
            <MousePointer2 size={16} className="text-[#C5A059]" />
            <h3 className="text-sm font-bold text-[#C5A059] uppercase tracking-widest">Select Terminology</h3>
          </div>
          {shuffledTerms.map((item) => (
            <motion.button
              key={`term-${item.id}`}
              animate={wrongShake && selectedTerm === item.id ? { x: [-5, 5, -5, 5, 0] } : {}}
              onClick={() => !solvedIds.includes(item.id) && setSelectedTerm(item.id)}
              disabled={solvedIds.includes(item.id)}
              className={`
                w-full p-5 rounded-lg border text-left font-bold transition-all text-lg shadow-sm
                ${solvedIds.includes(item.id) 
                  ? 'bg-slate-50 border-slate-100 text-slate-300 opacity-60' 
                  : selectedTerm === item.id 
                    ? 'bg-[#800000] border-[#800000] text-white shadow-lg scale-[1.02]' 
                    : 'bg-white border-slate-200 hover:border-[#C5A059] text-[#800000] hover:bg-slate-50'
                }
              `}
            >
              <div className="flex justify-between items-center">
                <span>{item.term}</span>
                {solvedIds.includes(item.id) && <Check size={20} className="text-green-600" />}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Definitions Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-200 pb-2">
            <Check size={16} className="text-[#C5A059]" />
            <h3 className="text-sm font-bold text-[#C5A059] uppercase tracking-widest">Find Definition</h3>
          </div>
          {shuffledDefs.map((item) => (
            <motion.button
              key={`def-${item.id}`}
              animate={wrongShake && selectedDef === item.id ? { x: [-5, 5, -5, 5, 0] } : {}}
              onClick={() => !solvedIds.includes(item.id) && setSelectedDef(item.id)}
              disabled={solvedIds.includes(item.id)}
              className={`
                w-full p-5 rounded-lg border text-left text-base lg:text-lg transition-all shadow-sm
                ${solvedIds.includes(item.id) 
                   ? 'bg-slate-50 border-slate-100 text-slate-300 opacity-60' 
                  : selectedDef === item.id 
                    ? 'bg-[#800000] border-[#800000] text-white shadow-lg scale-[1.02]' 
                    : 'bg-white border-slate-200 hover:border-[#C5A059] text-slate-700 hover:bg-slate-50'
                }
              `}
            >
              <div className="flex justify-between items-center">
                <span>{item.definition}</span>
                {solvedIds.includes(item.id) && <Check size={20} className="text-green-600 shrink-0 ml-2" />}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="h-24 mt-12 flex items-center justify-center w-full">
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button onClick={onNext} variant="primary" className="px-16 py-4 text-lg shadow-xl shadow-[#800000]/20">
                Module Complete - Continue
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};