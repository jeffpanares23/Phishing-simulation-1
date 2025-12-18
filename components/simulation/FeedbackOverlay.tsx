
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

interface Props {
  show: boolean;
  correct: boolean;
  justification: string;
  onNext: () => void;
}

export const FeedbackOverlay: React.FC<Props> = ({ show, correct, justification, onNext }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center p-3 md:p-6 bg-slate-900/10 pointer-events-none"
        >
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-t-4 md:border-t-8 border-transparent relative overflow-hidden pointer-events-auto mb-2 md:mb-4 max-h-[80vh] overflow-y-auto"
            style={{ borderTopColor: correct ? '#15803d' : '#b91c1c' }}
          >
            <div className="flex flex-col md:flex-row items-center md:items-start lg:items-center gap-4 md:gap-8">
              <div className={`shrink-0 p-3 md:p-4 rounded-full ${correct ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
                {correct ? <CheckCircle className="w-8 h-8 md:w-12 md:h-12" /> : <XCircle className="w-8 h-8 md:w-12 md:h-12" />}
              </div>
              
              <div className="flex-grow text-center md:text-left">
                <h3 className={`text-lg md:text-2xl font-black tracking-wide mb-1 md:mb-2 font-['Poppins'] ${correct ? 'text-green-800' : 'text-red-800'}`}>
                  {correct ? 'Assessment Validated' : 'Detection Failure'}
                </h3>
                <p className="text-xs md:text-base text-slate-600 font-medium leading-relaxed font-['Poppins']">
                  {justification}
                </p>
              </div>

              <div className="w-full md:w-auto mt-2 md:mt-0">
                <Button onClick={onNext} className="w-full md:min-w-[200px] h-12 md:h-14 py-2 md:py-4">
                  {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
                  Continue <ArrowRight className="w-[18px] h-[18px] md:w-5 md:h-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
