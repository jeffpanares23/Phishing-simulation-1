import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserX, GlobeLock, MessageCircleWarning, CheckCircle, XCircle, MousePointerClick } from 'lucide-react';
import { Button } from '../ui/Button';
import { LevelProps } from '../../types';

export const Level2Definition: React.FC<LevelProps> = ({ onNext, setGameState }) => {
  const [revealed, setRevealed] = useState<number[]>([]);
  const [quizAnswered, setQuizAnswered] = useState<boolean | null>(null);

  const cards = [
    { 
      id: 1, 
      title: 'Social Engineering', 
      icon: <UserX size={48} strokeWidth={1.5} />, 
      desc: 'Manipulating people into performing actions or divulging confidential info.' 
    },
    { 
      id: 2, 
      title: 'Impersonation', 
      icon: <GlobeLock size={48} strokeWidth={1.5} />, 
      desc: 'Pretending to be a trusted entity (CEO, IT Support) to gain access.' 
    },
    { 
      id: 3, 
      title: 'Delivery Vectors', 
      icon: <MessageCircleWarning size={48} strokeWidth={1.5} />, 
      desc: 'Attacks sent via Email (Phishing), SMS (Smishing), or Voice (Vishing).' 
    },
  ];

  const handleCardClick = (id: number) => {
    if (!revealed.includes(id)) {
      setRevealed([...revealed, id]);
      setGameState(prev => ({ ...prev, score: prev.score + 10 }));
    }
  };

  const handleQuiz = (isPhishing: boolean) => {
    if (quizAnswered !== null) return;
    const correct = isPhishing; 
    setQuizAnswered(correct);
    
    if (correct) {
      setGameState(prev => ({ ...prev, score: prev.score + 50 }));
      setTimeout(onNext, 2500);
    } else {
      setGameState(prev => ({ ...prev, score: Math.max(0, prev.score - 10) }));
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-6xl mx-auto p-6 lg:p-12 justify-center items-center">
      {/* Header Section */}
      <div className="mb-10 text-center w-full max-w-3xl">
        <h2 className="text-4xl md:text-5xl text-[#800000] uppercase mb-4 tracking-wide font-bold">Defining the Threat</h2>
        <div className="w-24 h-1 bg-[#C5A059] mx-auto mb-6 rounded-full"></div>
        <p className="text-slate-600 text-lg font-medium">
           Click each card to reveal the core concepts behind these attacks.
        </p>
      </div>
      
      {/* Cards Grid 
          Fix: Using sm:grid-cols-2 lg:grid-cols-3 ensures cards are never too narrow.
          Gap-8 ensures clear separation.
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full mb-12">
        {cards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group perspective-1000 w-full h-[22rem]" 
          >
            <div
              onClick={() => handleCardClick(card.id)}
              className={`
                relative w-full h-full text-center transition-all duration-700 preserve-3d cursor-pointer rounded-2xl
                ${revealed.includes(card.id) ? 'rotate-y-180' : 'transform hover:-translate-y-2'}
              `}
            >
              
              {/* FRONT FACE */}
              {/* Fix: Flex col justify-between distributes space evenly. No absolute centering reliance. */}
              <div className="absolute inset-0 backface-hidden bg-white border-2 border-slate-100 rounded-2xl flex flex-col justify-between p-8 shadow-md group-hover:shadow-xl group-hover:border-[#C5A059]/50 transition-all z-20 overflow-hidden">
                
                {/* Top Content Group */}
                <div className="flex flex-col items-center justify-center flex-grow gap-6">
                  <div className="text-[#800000] bg-[#FFF8E7] p-5 rounded-full border border-[#C5A059]/20 shadow-sm">
                    {card.icon}
                  </div>
                  <h3 className="text-4xl font-['Bebas_Neue'] text-[#800000] tracking-wider leading-none">
                    {card.title}
                  </h3>
                </div>

                {/* Footer pinned to bottom */}
                <div className="pt-4 border-t border-slate-50 text-[#C5A059] text-sm font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                   <MousePointerClick size={16} /> Tap to Reveal
                </div>
              </div>

              {/* BACK FACE */}
              <div className="absolute inset-0 backface-hidden bg-[#800000] border-2 border-[#C5A059] rounded-2xl flex flex-col justify-between p-8 shadow-md rotate-y-180 z-10 overflow-hidden">
                
                <div className="flex flex-col items-center flex-grow">
                  <h3 className="text-2xl font-['Bebas_Neue'] text-[#C5A059] mb-4 tracking-wide border-b-2 border-[#C5A059]/20 pb-3 w-full">
                    {card.title}
                  </h3>
                  <p className="text-white text-lg font-['Montserrat'] font-light leading-relaxed flex-grow flex items-center">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-4 text-[#C5A059] opacity-90 flex justify-center">
                   <CheckCircle size={32} />
                </div>
              </div>

            </div>
          </motion.div>
        ))}
      </div>

      {/* Quiz Section */}
      {revealed.length === 3 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-xl border-l-4 border-[#C5A059] shadow-xl max-w-3xl mx-auto w-full"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-grow text-center md:text-left">
              <span className="text-[#800000] font-['Bebas_Neue'] text-2xl tracking-wide block mb-2">Quick Check</span>
              <p className="text-slate-700 font-medium leading-relaxed">
                 You receive an SMS from the "CEO" requesting urgent gift card purchases. Is this valid?
              </p>
            </div>
            <div className="flex gap-4 min-w-max">
               <Button 
                  variant={quizAnswered === false ? 'secondary' : 'primary'} 
                  onClick={() => handleQuiz(true)}
                  disabled={quizAnswered !== null}
                  className="px-8"
                >
                  Phishing
                </Button>
               <Button 
                  variant={quizAnswered === false ? 'danger' : 'secondary'} 
                  onClick={() => handleQuiz(false)}
                  disabled={quizAnswered !== null}
                  className="px-8"
                >
                  Valid
                </Button>
            </div>
          </div>
          
          {quizAnswered !== null && (
            <motion.div initial={{opacity:0, height: 0}} animate={{opacity:1, height: 'auto'}} className="mt-6 pt-6 border-t border-slate-100 flex justify-center md:justify-start">
               {quizAnswered ? (
                  <div className="text-green-700 flex items-center gap-2 font-bold text-lg">
                    <CheckCircle size={24} /> Correct. Executives do not request financial transfers via SMS. (+50 PTS)
                  </div>
               ) : (
                  <div className="text-red-700 flex items-center gap-2 font-bold text-lg">
                    <XCircle size={24} /> Incorrect. This is a classic social engineering tactic.
                  </div>
               )}
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
};