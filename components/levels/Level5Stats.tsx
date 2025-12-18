import React, { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';
import { LevelProps } from '../../types';

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const spring = useSpring(0, { bounce: 0, duration: 2000 });
  const display = useTransform(spring, (current) => Math.round(current) + suffix);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
};

export const Level5Stats: React.FC<LevelProps> = ({ onNext }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full max-w-5xl mx-auto p-8 space-y-16">
      <div className="text-center">
        <h2 className="text-5xl text-[#800000] uppercase mb-4 font-bold">The Human Firewall</h2>
        <div className="w-20 h-1 bg-[#C5A059] mx-auto mb-6 rounded-full"></div>
        <p className="text-slate-700 text-xl font-light max-w-2xl mx-auto leading-relaxed">Technological defenses are robust, yet human vigilance remains the critical variable.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 w-full">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-12 border-t-4 border-[#800000] shadow-md hover:shadow-xl transition-shadow text-center rounded-b-lg"
        >
          <div className="text-8xl font-['Bebas_Neue'] text-[#800000] mb-2 leading-none">
            <Counter value={90} suffix="%" />
          </div>
          <p className="text-base font-bold uppercase tracking-wider text-[#C5A059] mb-4">Attack Vector</p>
          <p className="text-slate-700 text-lg">of all data breaches originate from a <strong>phishing email</strong>.</p>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-12 border-t-4 border-[#C5A059] shadow-md hover:shadow-xl transition-shadow text-center rounded-b-lg"
        >
          <div className="text-8xl font-['Bebas_Neue'] text-[#C5A059] mb-2 leading-none">
             $<Counter value={4} suffix="M+" />
          </div>
           <p className="text-base font-bold uppercase tracking-wider text-[#800000] mb-4">Financial Impact</p>
          <p className="text-slate-700 text-lg">average consolidated cost of a single data breach event.</p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
        className="flex items-center gap-8 p-8 bg-slate-50 border border-slate-200 rounded-lg max-w-3xl shadow-sm"
      >
        <div className="bg-[#800000] p-5 rounded-full text-white shadow-md">
          <ShieldCheck size={40} />
        </div>
        <div>
          <h3 className="font-bold text-2xl text-[#800000] uppercase tracking-wide mb-2">You are the Shield</h3>
          <p className="text-lg text-slate-700 leading-relaxed">Organizational security relies on your ability to detect anomalies.</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <Button onClick={onNext} variant="primary" className="px-10 py-4 text-lg">Resume Training</Button>
      </motion.div>
    </div>
  );
};