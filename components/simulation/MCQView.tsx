
import React, { useState } from 'react';
import { AssessmentProps } from '../../types';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

export const MCQView: React.FC<AssessmentProps> = ({ 
  assessment, 
  onAnswer, 
  showFeedback, 
  isCorrect, 
  selectedAnswer 
}) => {
  const [internalSelected, setInternalSelected] = useState<string | null>(null);

  const handleSelection = (choice: string) => {
    if (showFeedback) return;
    setInternalSelected(choice);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto px-2">
      <div className="mb-6 md:mb-8 text-center md:text-left">
        <span className="text-[#C5A059] font-bold uppercase tracking-widest text-[10px] md:text-sm mb-2 block">
          Assessment {assessment.id} / 15 — {assessment.category}
        </span>
        <h2 className="text-xl md:text-3xl font-extrabold text-[#800000] tracking-tight leading-tight font-['Poppins']">
          {assessment.question}
        </h2>
      </div>

      <div className="grid gap-3 md:gap-4 flex-grow">
        {assessment.choices?.map((choice, i) => {
          const isUserSelection = (showFeedback ? selectedAnswer : internalSelected) === choice;
          const isCorrectAnswer = showFeedback && assessment.correctAnswer === choice;
          const isWrongSelection = showFeedback && isUserSelection && !isCorrect;

          let styles = "border-slate-200 bg-white hover:border-[#C5A059]";
          if (showFeedback) {
             if (isCorrectAnswer) styles = "border-green-600 bg-green-50 text-green-700 ring-2 ring-green-600 ring-inset";
             else if (isWrongSelection) styles = "border-red-600 bg-red-50 text-red-700 opacity-80";
             else styles = "border-slate-100 bg-white text-slate-300 opacity-50";
          } else if (isUserSelection) {
             styles = "border-[#800000] bg-red-50 text-[#800000]";
          }

          return (
            <motion.button
              key={i}
              whileHover={!showFeedback ? { scale: 1.01 } : {}}
              whileTap={!showFeedback ? { scale: 0.99 } : {}}
              onClick={() => handleSelection(choice)}
              disabled={showFeedback}
              className={`
                p-4 md:p-6 text-left border-2 rounded-lg transition-all text-sm md:text-lg font-medium font-['Poppins'] flex items-center justify-between
                ${styles}
              `}
            >
              <span className="leading-snug">{choice}</span>
              {showFeedback && (
                <div className="shrink-0 ml-4">
                  {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
                  {isCorrectAnswer && <Check className="w-5 h-5 md:w-6 md:h-6" />}
                  {isWrongSelection && <X className="w-5 h-5 md:w-6 md:h-6" />}
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-8 md:mt-12 flex justify-center">
        {!showFeedback && (
          <Button 
            disabled={!internalSelected} 
            onClick={() => onAnswer(internalSelected === assessment.correctAnswer, internalSelected!)}
            className="w-full md:w-auto md:px-16"
          >
            Submit Response
          </Button>
        )}
      </div>
    </div>
  );
};
