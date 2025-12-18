
import React, { useState } from 'react';
import { AssessmentProps } from '../../types';
import { Button } from '../ui/Button';
import { ShieldAlert, ShieldCheck, Link2 } from 'lucide-react';

export const EmailView: React.FC<AssessmentProps> = ({ 
  assessment, 
  onAnswer, 
  showFeedback, 
  isCorrect, 
  selectedAnswer 
}) => {
  const [choice, setChoice] = useState<'Phishing' | 'Legitimate' | null>(null);
  const [hoveredUrl, setHoveredUrl] = useState<string | null>(null);
  const data = assessment.emailData!;

  const renderBodyWithLinks = (body: string) => {
    if (!data.links || data.links.length === 0) return body;

    let parts: (string | React.ReactNode)[] = [body];
    
    data.links.forEach((link) => {
      const placeholder = `[Link: ${link.text}]`;
      const newParts: (string | React.ReactNode)[] = [];
      
      parts.forEach((part) => {
        if (typeof part === 'string') {
          const split = part.split(placeholder);
          split.forEach((text, i) => {
            newParts.push(text);
            if (i < split.length - 1) {
              newParts.push(
                <span
                  key={link.text + i}
                  onMouseEnter={() => setHoveredUrl(link.actualUrl)}
                  onMouseLeave={() => setHoveredUrl(null)}
                  className="text-blue-600 underline cursor-pointer hover:text-blue-800 transition-colors font-medium inline-flex items-center gap-1 bg-blue-50/50 px-1 rounded break-all"
                >
                  <Link2 size={14} className="opacity-70 shrink-0" />
                  {link.text}
                </span>
              );
            }
          });
        } else {
          newParts.push(part);
        }
      });
      parts = newParts;
    });

    return parts;
  };

  const handleSelection = (val: 'Phishing' | 'Legitimate') => {
    if (showFeedback) return;
    setChoice(val);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-3xl mx-auto px-2">
      <div className="mb-4 md:mb-6 text-center md:text-left">
        <span className="text-[#C5A059] font-bold uppercase tracking-widest text-[10px] md:text-sm mb-2 block">
          Assessment {assessment.id} / 15 — {assessment.category}
        </span>
        <h2 className="text-xl md:text-2xl font-bold text-[#800000] font-['Poppins']">Analyze the Communication</h2>
      </div>

      {/* Mock Email UI - Corporate Enterprise Style */}
      <div className="bg-white rounded-lg shadow-xl border border-slate-300 overflow-hidden flex flex-col mb-6 md:mb-8 relative">
        {/* Email Client Header Bar */}
        <div className="bg-[#f8fafc] px-4 py-2 md:py-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
            </div>
            <span className="text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise Outlook v2.4</span>
        </div>

        {/* Header Details */}
        <div className="p-4 md:p-6 border-b border-slate-100 bg-white">
          <div className="flex gap-3 md:gap-4 mb-2 md:mb-3 items-start md:items-center">
            <span className="font-bold text-slate-400 uppercase text-[8px] md:text-[10px] w-10 md:w-14 text-right shrink-0 mt-1.5 md:mt-0">From</span>
            <span className="text-xs md:text-sm font-semibold text-slate-800 bg-slate-50 px-2 md:px-3 py-1 rounded border border-slate-100 break-all">{data.from}</span>
          </div>
          <div className="flex gap-3 md:gap-4 items-start md:items-center">
            <span className="font-bold text-slate-400 uppercase text-[8px] md:text-[10px] w-10 md:w-14 text-right shrink-0 mt-1 md:mt-0">Subject</span>
            <span className="text-xs md:text-sm font-bold text-slate-900 leading-tight">{data.subject}</span>
          </div>
        </div>

        {/* Email Body Content */}
        <div className="p-6 md:p-10 font-sans text-slate-700 leading-relaxed whitespace-pre-wrap min-h-[200px] md:min-h-[300px] text-sm md:text-[15px] overflow-y-auto max-h-[400px]">
          {renderBodyWithLinks(data.body)}
          
          {!data.body.includes('Regards') && !data.body.includes('Best') && (
            <div className="mt-8 md:mt-12 pt-4 md:pt-6 border-t border-slate-50 text-slate-400 text-[10px] md:text-xs italic">
                Automated System Notification - Internal Use Only
            </div>
          )}
        </div>

        {/* Browser Status Bar Emulation */}
        <div className={`h-6 md:h-8 px-3 flex items-center bg-slate-100/80 border-t border-slate-200 transition-opacity duration-200 ${hoveredUrl ? 'opacity-100' : 'opacity-0'}`}>
           <span className="text-[9px] md:text-[11px] font-mono text-slate-600 truncate">
             {hoveredUrl}
           </span>
        </div>
      </div>

      {/* Decision Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-xl mx-auto mb-8">
        <button
          disabled={showFeedback}
          onClick={() => handleSelection('Phishing')}
          className={`
            p-4 md:p-5 rounded-lg border-2 flex flex-row sm:flex-col items-center justify-center gap-3 md:gap-2 font-bold transition-all
            ${(showFeedback ? selectedAnswer === 'Phishing' : choice === 'Phishing')
              ? 'bg-red-50 border-red-600 text-red-700 shadow-lg' 
              : 'bg-white border-slate-200 hover:border-red-200 text-slate-600 hover:bg-red-50/30'
            }
            ${showFeedback && assessment.correctAnswer === 'Phishing' ? 'ring-4 ring-green-600' : ''}
            ${showFeedback && choice !== 'Phishing' && assessment.correctAnswer !== 'Phishing' ? 'opacity-40' : ''}
          `}
        >
          {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
          <ShieldAlert className="shrink-0 w-5 h-5 md:w-6 md:h-6" /> 
          <span className="text-[10px] md:text-xs tracking-widest uppercase">Mark as Phishing</span>
        </button>

        <button
          disabled={showFeedback}
          onClick={() => handleSelection('Legitimate')}
          className={`
            p-4 md:p-5 rounded-lg border-2 flex flex-row sm:flex-col items-center justify-center gap-3 md:gap-2 font-bold transition-all
            ${(showFeedback ? selectedAnswer === 'Legitimate' : choice === 'Legitimate')
              ? 'bg-green-50 border-green-600 text-green-700 shadow-lg' 
              : 'bg-white border-slate-200 hover:border-red-200 text-slate-600 hover:bg-green-50/30'
            }
            ${showFeedback && assessment.correctAnswer === 'Legitimate' ? 'ring-4 ring-green-600' : ''}
            ${showFeedback && choice !== 'Legitimate' && assessment.correctAnswer !== 'Legitimate' ? 'opacity-40' : ''}
          `}
        >
          {/* Fixed: Replaced invalid responsive props with Tailwind classes */}
          <ShieldCheck className="shrink-0 w-5 h-5 md:w-6 md:h-6" /> 
          <span className="text-[10px] md:text-xs tracking-widest uppercase">Mark as Legitimate</span>
        </button>
      </div>

      <div className="flex justify-center pb-8">
        {!showFeedback && (
          <Button 
            disabled={!choice} 
            onClick={() => onAnswer(choice === assessment.correctAnswer, choice!)}
            className="w-full md:w-auto md:px-24"
          >
            Finalize Assessment
          </Button>
        )}
      </div>
    </div>
  );
};
