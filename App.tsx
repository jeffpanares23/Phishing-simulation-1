
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GameState } from './types';
import { ProgressBar } from './components/ProgressBar';
import { ASSESSMENTS } from './constants';
import { MCQView } from './components/simulation/MCQView';
import { TFView } from './components/simulation/TFView';
import { EmailView } from './components/simulation/EmailView';
import { SummaryView } from './components/simulation/SummaryView';
import { FeedbackOverlay } from './components/simulation/FeedbackOverlay';
import { IntroView } from './components/simulation/IntroView';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    currentStep: 1,
    totalSteps: ASSESSMENTS.length,
    completed: false,
    started: false,
    history: [],
    badges: [],
    currentLevel: 1,
    maxLevel: ASSESSMENTS.length
  });

  const [feedback, setFeedback] = useState<{
    show: boolean;
    correct: boolean;
    justification: string;
    selectedAnswer?: string | boolean;
  }>({ show: false, correct: false, justification: '' });

  const startAssessment = () => {
    setGameState(prev => ({ ...prev, started: true }));
  };

  const handleAnswer = (correct: boolean, selectedAnswer: string | boolean) => {
    const currentAssessment = ASSESSMENTS[gameState.currentStep - 1];
    setFeedback({
      show: true,
      correct,
      justification: currentAssessment.justification,
      selectedAnswer
    });

    setGameState(prev => ({
      ...prev,
      score: correct ? prev.score + 100 : prev.score,
      history: [...prev.history, { id: currentAssessment.id, correct }]
    }));
  };

  const nextStep = () => {
    setFeedback({ show: false, correct: false, justification: '' });
    if (gameState.currentStep < gameState.totalSteps) {
      setGameState(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
        currentLevel: prev.currentLevel + 1
      }));
      // Scroll to top for new question on mobile
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setGameState(prev => ({ ...prev, completed: true }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const restart = () => {
    setGameState({
      score: 0,
      currentStep: 1,
      totalSteps: ASSESSMENTS.length,
      completed: false,
      started: false,
      history: [],
      badges: [],
      currentLevel: 1,
      maxLevel: ASSESSMENTS.length
    });
    setFeedback({ show: false, correct: false, justification: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderAssessment = () => {
    if (!gameState.started) {
      return <IntroView onStart={startAssessment} />;
    }

    if (gameState.completed) return <SummaryView state={gameState} onRestart={restart} />;
    
    const assessment = ASSESSMENTS[gameState.currentStep - 1];
    const commonProps = {
      assessment,
      onAnswer: (correct: boolean) => {
        // Handled in specific views via callback
      },
      showFeedback: feedback.show,
      isCorrect: feedback.correct,
      selectedAnswer: feedback.selectedAnswer
    };
    
    switch (assessment.type) {
      case 'mcq':
        return <MCQView {...commonProps} onAnswer={(correct, ans) => handleAnswer(correct, ans)} />;
      case 'tf':
        return <TFView {...commonProps} onAnswer={(correct, ans) => handleAnswer(correct, ans)} />;
      case 'email':
        return <EmailView {...commonProps} onAnswer={(correct, ans) => handleAnswer(correct, ans)} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-['Poppins']">
      {(gameState.started && !gameState.completed) && <ProgressBar gameState={gameState} />}
      
      <main className={`flex-grow flex flex-col items-center justify-center p-4 md:p-8 lg:p-12 ${gameState.started && !gameState.completed ? 'mt-16 pb-32' : ''}`}>
        <div className="max-w-4xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={gameState.started ? (gameState.completed ? 'done' : gameState.currentStep) : 'intro'}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {renderAssessment()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <footer className="py-8 bg-white/30 border-t border-slate-100 flex flex-col items-center justify-center gap-2">
         <p className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.3em] font-black">
           © AI Engineering Team - 2025
         </p>
         <p className="text-[8px] text-slate-300 uppercase tracking-widest font-bold">
           Secure Assessment Module
         </p>
      </footer>

      <FeedbackOverlay 
        show={feedback.show}
        correct={feedback.correct}
        justification={feedback.justification}
        onNext={nextStep}
      />
    </div>
  );
};

export default App;
