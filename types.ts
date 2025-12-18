
import React from 'react';

export type AssessmentType = 'mcq' | 'tf' | 'email';

export interface EmailLink {
  text: string;
  actualUrl: string;
}

export interface Assessment {
  id: number;
  category: string;
  type: AssessmentType;
  question?: string;
  statement?: string;
  choices?: string[];
  correctAnswer: string | boolean;
  justification: string;
  // For Email Identification
  emailData?: {
    from: string;
    subject: string;
    body: string;
    isPhishing: boolean;
    flags: { id: string; label: string; offset?: string }[];
    links?: EmailLink[];
  };
}

export interface GameState {
  score: number;
  currentStep: number;
  totalSteps: number;
  completed: boolean;
  started: boolean;
  history: { id: number; correct: boolean }[];
  badges: string[];
  currentLevel: number;
  maxLevel: number;
}

export interface LevelProps {
  onNext: () => void;
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

export interface PhishingType {
  id: string;
  term: string;
  definition: string;
}

export interface AssessmentProps {
  assessment: Assessment;
  onAnswer: (correct: boolean, selectedAnswer: string | boolean) => void;
  showFeedback?: boolean;
  isCorrect?: boolean;
  selectedAnswer?: string | boolean;
}
