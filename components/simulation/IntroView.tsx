
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Target, Eye, Zap, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';

interface IntroViewProps {
  onStart: () => void;
}

export const IntroView: React.FC<IntroViewProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] text-center max-w-4xl mx-auto py-8 px-4 md:px-6">
      {/* Exact Image Logo Integration with Base64 */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className="relative mb-8 md:mb-12"
      >
        <div className="relative w-48 h-48 md:w-80 md:h-80 rounded-full flex items-center justify-center bg-white shadow-2xl overflow-hidden group border-4 border-slate-50">
          <img 
            src="../../assets/ps1.png" 
            alt="Phishing Simulation Assessment Exercise" 
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110 p-2"
            onError={(e) => {
              // If the CDN link fails, we use a descriptive placeholder to avoid a blank screen
              e.currentTarget.src = "https://placehold.co/600x600/ffffff/800000?text=PHISHING+SIMULATION";
            }}
          />
          
          {/* Subtle Outer Glow/Pulse */}
          <motion.div 
            animate={{ 
              boxShadow: ["0 0 0 0px rgba(10, 77, 110, 0.2)", "0 0 0 20px rgba(10, 77, 110, 0)"] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full pointer-events-none"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-4 px-2"
      >
        <h1 className="text-3xl md:text-6xl font-black text-[#800000] uppercase tracking-tight leading-none font-['Poppins']">
          The First Line of Defense: <span className="text-[#C5A059]">That's You.</span>
        </h1>
        <div className="max-w-2xl mx-auto">
          <p className="text-lg md:text-2xl text-slate-700 font-['Poppins'] font-semibold leading-relaxed">
            You've completed Part 1 of our awareness journey. You've seen the tactics—now it's time to outsmart them.
          </p>
          <p className="text-slate-500 mt-2 text-base md:text-lg italic">
            Can you navigate the <span className="text-[#800000] font-bold">Hook</span>, the <span className="text-[#800000] font-bold">Bait</span>, and the <span className="text-[#800000] font-bold">Catch</span> without falling for the trap?
          </p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 w-full max-w-3xl my-8 md:my-10 px-2"
      >
        {[
          { icon: <Target className="text-[#0a4d6e]" size={18} />, text: "Identify the Kill Chain" },
          { icon: <Eye className="text-[#0a4d6e]" size={18} />, text: "Spot Subtle Red Flags" },
          { icon: <Zap className="text-[#0a4d6e]" size={18} />, text: "Neutralize Live Threats" }
        ].map((item, i) => (
          <div key={i} className="bg-white p-3 md:p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 hover:border-[#C5A059]/30 transition-colors">
            <div className="p-2 bg-slate-50 rounded-lg shrink-0">{item.icon}</div>
            <span className="font-bold text-slate-700 text-[10px] md:text-xs uppercase tracking-wider text-left leading-tight">{item.text}</span>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="w-full flex flex-col items-center px-4"
      >
        <Button onClick={onStart} className="w-full sm:w-auto px-10 md:px-20 py-4 md:py-6 text-xl md:text-2xl gap-4 shadow-2xl hover:shadow-[#800000]/30 group rounded-full">
          Validate My Skills 
          <Play fill="currentColor" className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
        </Button>
        <div className="mt-6 flex items-center gap-2 text-slate-400 text-xs md:text-sm font-medium uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4 text-green-600" /> 
          Secure Simulation Environment Active
        </div>
      </motion.div>
    </div>
  );
};
