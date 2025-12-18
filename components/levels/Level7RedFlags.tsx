import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flag, CheckCircle, AlertTriangle, Paperclip } from 'lucide-react';
import { Button } from '../ui/Button';
import { LevelProps } from '../../types';

export const Level7RedFlags: React.FC<LevelProps> = ({ onNext, setGameState }) => {
  const [foundFlags, setFoundFlags] = useState<string[]>([]);

  // The flags in the email
  const flags = [
    { id: 'sender', label: 'External Domain' },
    { id: 'urgency', label: 'Artificial Urgency' },
    { id: 'greeting', label: 'Generic Greeting' },
    { id: 'link', label: 'Malicious Link' },
  ];

  const handleFlagClick = (id: string) => {
    if (!foundFlags.includes(id)) {
      setFoundFlags([...foundFlags, id]);
      setGameState(prev => ({ ...prev, score: prev.score + 50 }));
    }
  };

  const isComplete = foundFlags.length === flags.length;

  return (
    <div className="flex flex-col items-center h-full p-4 lg:p-8 max-w-5xl mx-auto w-full">
      <div className="text-center mb-6">
        <h2 className="text-3xl md:text-4xl text-[#800000] uppercase mb-2 font-bold">Analyze the Artifact</h2>
        <p className="text-slate-600 text-lg">Identify <span className="font-bold text-[#800000]">4 indicators of compromise</span> within this email.</p>
      </div>

      {/* Mock Email Interface - Modern Outlook/Gmail Style */}
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl overflow-hidden border border-slate-300 relative flex flex-col">
        {/* Email Header Controls */}
        <div className="bg-[#f3f4f6] px-4 py-2 border-b border-slate-200 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>

        {/* Header Details */}
        <div className="bg-white p-6 border-b border-slate-100 text-base">
          <div className="flex flex-col md:flex-row gap-2 md:gap-4 mb-3 md:items-center">
            <span className="font-bold text-slate-500 uppercase tracking-wider text-xs w-20 text-left md:text-right pt-1 md:pt-0">From</span>
            <div 
              onClick={() => handleFlagClick('sender')}
              className={`flex-grow cursor-pointer p-2 -ml-2 rounded border border-transparent transition-all group ${foundFlags.includes('sender') ? 'bg-red-50 border-red-200' : 'hover:bg-slate-50'}`}
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`font-semibold ${foundFlags.includes('sender') ? 'text-red-900' : 'text-slate-900'}`}>HR Department</span>
                <span className={`${foundFlags.includes('sender') ? 'text-red-700 font-bold' : 'text-slate-500'}`}>&lt;payroll-update@hr-secure-portal-web.com&gt;</span>
                {foundFlags.includes('sender') && <div className="ml-auto text-xs bg-red-100 text-red-800 px-2 py-1 rounded font-bold flex items-center gap-1"><Flag size={12}/> External Domain</div>}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-center">
            <span className="font-bold text-slate-500 uppercase tracking-wider text-xs w-20 text-left md:text-right">Subject</span>
             <span className="font-semibold text-slate-800 p-2 -ml-2">
              ACTION REQUIRED: Salary Adjustment 2024
            </span>
          </div>
        </div>

        {/* Email Body */}
        <div className="p-8 md:p-10 font-['Arial'] text-slate-800 leading-relaxed text-lg">
          
          {/* Greeting Flag */}
          <div className="mb-6">
            <span 
                onClick={() => handleFlagClick('greeting')}
                className={`cursor-pointer px-1 -ml-1 rounded transition-colors inline-block ${foundFlags.includes('greeting') ? 'bg-red-100 text-red-900 ring-2 ring-red-200' : 'hover:bg-yellow-50'}`}
            >
                Dear Employee,
            </span>
             {foundFlags.includes('greeting') && <span className="text-red-600 text-sm font-bold ml-2">← Generic Greeting</span>}
          </div>

          <p className="mb-4">
            Our records indicate a discrepancy in your direct deposit information for the upcoming pay cycle. 
          </p>
          
          <p className="mb-6">
            To ensure your paycheck is processed on time, you are required to validate your banking details immediately.
            <span 
              onClick={() => handleFlagClick('urgency')}
              className={`ml-1 cursor-pointer px-1 rounded transition-colors ${foundFlags.includes('urgency') ? 'bg-red-100 text-red-900 font-bold' : 'hover:bg-yellow-50 border-b-2 border-yellow-200'}`}
            >
              Failure to complete this by 5:00 PM today will result in a payment delay.
            </span>
             {foundFlags.includes('urgency') && <span className="block mt-1 text-red-600 text-sm font-bold">⚠ Creates Artificial Urgency</span>}
          </p>

          {/* Link Flag */}
          <div className="py-6 flex flex-col items-start gap-2">
            <button 
              onClick={() => handleFlagClick('link')}
              className={`px-8 py-4 bg-[#0056b3] text-white font-bold text-base rounded shadow-sm hover:bg-[#004494] transition-all relative group ${foundFlags.includes('link') ? 'ring-4 ring-red-500 opacity-50' : ''}`}
            >
              Update Salary Info Now
              
              {/* Fake Hover Tooltip that mimics browser behavior */}
              <div className="absolute -bottom-8 left-0 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-10">
                http://bit.ly/secure-payroll-login-v2
              </div>
            </button>

            {foundFlags.includes('link') && (
                <motion.div initial={{opacity:0, x: -10}} animate={{opacity:1, x:0}} className="bg-red-50 border border-red-200 p-3 rounded text-red-800 text-sm flex gap-2 items-center">
                    <AlertTriangle size={16} /> 
                    <span><strong>Malicious Link:</strong> The destination (bit.ly) hides the real URL and does not match the company domain.</span>
                </motion.div>
            )}
          </div>

          <div className="mt-12 pt-6 border-t border-slate-200 text-slate-500 text-base">
            <p className="font-bold text-slate-600">Human Resources Team</p>
            <p className="italic text-sm mt-1">Global Corporate Services</p>
          </div>
        </div>
      </div>

      <div className="mt-8 h-24 w-full flex justify-center items-center">
        {isComplete ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center bg-green-50 px-8 py-4 rounded-lg border border-green-200 shadow-sm">
             <div className="text-green-800 font-bold mb-3 flex items-center gap-2 text-xl uppercase tracking-wide">
                <CheckCircle size={24}/> Threat Identified
            </div>
             <Button onClick={onNext} variant="primary" className="px-10">Proceed to Scenario</Button>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-3 text-slate-400 font-bold uppercase text-sm tracking-widest items-center bg-white px-6 py-3 rounded-full shadow-sm border border-slate-100">
                <span>Threats Detected:</span>
                <span className="text-[#800000] text-2xl font-['Bebas_Neue']">{foundFlags.length} / 4</span>
            </div>
            <p className="text-slate-400 text-xs">Hover over links and check sender details carefully.</p>
          </div>
        )}
      </div>
    </div>
  );
};