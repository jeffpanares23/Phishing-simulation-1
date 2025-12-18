import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Play } from 'lucide-react';
import { Button } from '../ui/Button';
import { LevelProps } from '../../types';

export const Level1Title: React.FC<LevelProps> = ({ onNext }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center space-y-10 p-8 max-w-4xl mx-auto">
      
      {/* Icon: Gold emphasis, minimal background */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="p-6 rounded-full border border-[#C5A059]/30 bg-[#C5A059]/5"
      >
        <ShieldAlert size={80} className="text-[#C5A059]" strokeWidth={1.5} />
      </motion.div>

      <div className="space-y-4">
        {/* Title: Bebas Neue, Maroon */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-7xl font-bold text-[#800000] uppercase tracking-wide leading-none"
        >
          Spot the Hook
        </motion.h1>
        
        {/* Divider: Thin Gold Line */}
        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: "100px" }} 
          className="h-[1px] bg-[#C5A059] mx-auto"
        />

        {/* Subtitle: Montserrat, Neutral */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl text-slate-600 font-light"
        >
          Phishing Awareness 101: Corporate Security Essentials
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="pt-8"
      >
        <Button onClick={onNext} className="text-lg px-10 py-4 shadow-xl shadow-slate-200">
          Begin Module <Play size={18} />
        </Button>
      </motion.div>
      
      <p className="text-xs text-slate-400 uppercase tracking-widest fixed bottom-8">Internal Use Only</p>
    </div>
  );
};