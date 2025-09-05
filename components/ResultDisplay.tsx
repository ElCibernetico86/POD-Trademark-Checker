import React from 'react';
import type { Trademark } from '../types';

interface ResultDisplayProps {
  phrase: string;
  trademarks: Trademark[];
}

// Define the component outside to prevent re-creation on re-renders
const HighlightedText: React.FC<{ phrase: string; trademarks: Trademark[] }> = ({ phrase, trademarks }) => {
  if (trademarks.length === 0) {
    return <p className="text-2xl font-semibold text-green-400 tracking-wider">{phrase}</p>;
  }

  // Sort trademarks by length descending to match longer phrases first
  const sortedTrademarks = [...trademarks].sort((a, b) => b.term.length - a.term.length);

  // Fix: Use React.ReactElement instead of JSX.Element to avoid issues with JSX namespace resolution.
  const parts: (string | React.ReactElement)[] = [];
  let lastIndex = 0;
  
  // A simplified search that works well for non-overlapping cases.
  // Using regex might be better for complex cases, but this is robust for this use-case.
  let remainingPhrase = phrase;
  
  while(remainingPhrase.length > 0) {
    let foundMatch = false;
    for (const trademark of sortedTrademarks) {
      // Case-insensitive search
      const lowerTerm = trademark.term.toLowerCase();
      const lowerPhrase = remainingPhrase.toLowerCase();

      if (lowerPhrase.startsWith(lowerTerm)) {
        const originalTerm = remainingPhrase.substring(0, trademark.term.length);
        const colorClass = trademark.wordCount > 1 
          ? 'bg-red-500/30 text-red-300' 
          : 'bg-yellow-500/30 text-yellow-300';
        
        parts.push(
          <span key={`${lastIndex}-${trademark.term}`} className={`px-2 py-1 rounded-md ${colorClass}`}>
            {originalTerm}
          </span>
        );
        lastIndex += originalTerm.length;
        remainingPhrase = remainingPhrase.substring(originalTerm.length);
        foundMatch = true;
        break;
      }
    }

    if (!foundMatch) {
      parts.push(remainingPhrase[0]);
      lastIndex++;
      remainingPhrase = remainingPhrase.substring(1);
    }
  }

  return (
    <p className="text-2xl font-semibold tracking-wider whitespace-pre-wrap leading-relaxed">
      {parts.map((part, index) => <React.Fragment key={index}>{part}</React.Fragment>)}
    </p>
  );
};

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ phrase, trademarks }) => {
  return (
    <div className="space-y-6">
      <div className="p-6 bg-slate-900/70 rounded-lg">
        <HighlightedText phrase={phrase} trademarks={trademarks} />
      </div>

      {trademarks.length > 0 ? (
        <div className="flex items-center justify-center space-x-6 text-sm text-slate-300">
          <div className="flex items-center space-x-2">
            <span className="h-4 w-4 rounded-full bg-red-500/50 border border-red-400"></span>
            <span>Multi-Word Trademark</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="h-4 w-4 rounded-full bg-yellow-500/50 border border-yellow-400"></span>
            <span>Single-Word Trademark</span>
          </div>
        </div>
      ) : (
        <div className="text-center text-green-400 font-semibold p-4 bg-green-900/50 rounded-lg">
          No potential trademarks found in the phrase.
        </div>
      )}
    </div>
  );
};