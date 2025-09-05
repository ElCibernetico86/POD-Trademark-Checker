
import React from 'react';

interface PhraseInputProps {
  phrase: string;
  setPhrase: (phrase: string) => void;
  onSearch: () => void;
  isLoading: boolean;
}

export const PhraseInput: React.FC<PhraseInputProps> = ({ phrase, setPhrase, onSearch, isLoading }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && !isLoading) {
      onSearch();
    }
  };
  
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <input
        type="text"
        value={phrase}
        onChange={(e) => setPhrase(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g., 'Just Do It For The Cats'"
        className="flex-grow bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-100 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition duration-200 w-full"
        disabled={isLoading}
      />
      <button
        onClick={onSearch}
        disabled={isLoading || !phrase.trim()}
        className="bg-cyan-500 text-slate-900 font-bold py-3 px-6 rounded-lg hover:bg-cyan-400 transition duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-slate-900 mr-3"></div>
            Searching...
          </>
        ) : (
          'Check Trademarks'
        )}
      </button>
    </div>
  );
};
