
import React, { useState } from 'react';
import { AssessmentProps } from '../../types';
import { Button } from '../ui/Button';
import { CheckCircle, XCircle } from 'lucide-react';

export const TFView: React.FC<AssessmentProps> = ({ assessment, onAnswer }) => {
  const [selected, setSelected] = useState<boolean | null>(null);

  return (
    <div className="flex flex-col h-full justify-center max-w-2xl mx-auto w-full px-2">
      <div className="text-center mb-8 md:mb-12">
        <span className="text-[#C5A059] font-bold uppercase tracking-widest text-[10px] md:text-sm mb-4 block">
           Assessment {assessment.id} / 15 — {assessment.category}
        </span>
        <div className="bg-white p-6 md:p-12 rounded-xl shadow-sm border border-slate-100">
           <h2 className="text-lg md:text-3xl font-medium text-slate-800 leading-relaxed font-['Poppins']">
            "{assessment.statement}"
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 w-full">
        <button
          onClick={() => setSelected(true)}
          className={`
            flex flex-row sm:flex-col items-center justify-center gap-4 p-6 md:p-8 rounded-xl border-2 md:border-4 transition-all
            ${selected === true 
              ? 'border-green-600 bg-green-50 text-green-700 shadow-md' 
              : 'border-slate-200 bg-white hover:border-green-200 text-slate-400'
            }
          `}
        >
          {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
          <CheckCircle className="shrink-0 w-8 h-8 md:w-12 md:h-12" />
          <span className="text-xl md:text-2xl font-black tracking-widest font-['Poppins']">TRUE</span>
        </button>

        <button
          onClick={() => setSelected(false)}
          className={`
            flex flex-row sm:flex-col items-center justify-center gap-4 p-6 md:p-8 rounded-xl border-2 md:border-4 transition-all
            ${selected === false 
              ? 'border-red-600 bg-red-50 text-red-700 shadow-md' 
              : 'border-slate-200 bg-white hover:border-red-200 text-slate-400'
            }
          `}
        >
          {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
          <XCircle className="shrink-0 w-8 h-8 md:w-12 md:h-12" />
          <span className="text-xl md:text-2xl font-black tracking-widest font-['Poppins']">FALSE</span>
        </button>
      </div>

      <div className="mt-10 md:mt-16 flex justify-center">
        <Button 
          disabled={selected === null} 
          onClick={() => onAnswer(selected === assessment.correctAnswer, selected!)}
          className="w-full md:w-auto md:px-16"
        >
          Submit Response
        </Button>
      </div>
    </div>
  );
};
