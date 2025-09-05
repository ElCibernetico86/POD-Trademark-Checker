
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { PhraseInput } from './components/PhraseInput';
import { ResultDisplay } from './components/ResultDisplay';
import { InfoIcon } from './components/icons/InfoIcon';
import { PRODUCT_CATEGORIES } from './constants';
import type { Trademark } from './types';
import { checkTrademarks } from './services/geminiService';

const App: React.FC = () => {
  const [phrase, setPhrase] = useState<string>('');
  const [trademarks, setTrademarks] = useState<Trademark[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchedPhrase, setSearchedPhrase] = useState<string>('');

  const handleSearch = useCallback(async () => {
    if (!phrase.trim()) {
      setError('Please enter a phrase to check.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setTrademarks(null);
    setSearchedPhrase(phrase);

    try {
      const results = await checkTrademarks(phrase, PRODUCT_CATEGORIES);
      setTrademarks(results);
    } catch (err) {
      console.error(err);
      setError('Failed to check trademarks. The API might be unavailable or an error occurred. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [phrase]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        
        <main className="mt-8 space-y-8">
          <div className="bg-slate-800/50 rounded-xl shadow-lg p-6 border border-slate-700">
            <h2 className="text-xl font-semibold text-cyan-300 mb-4">1. Products Checked</h2>
            <ProductList products={PRODUCT_CATEGORIES} />
          </div>

          <div className="bg-slate-800/50 rounded-xl shadow-lg p-6 border border-slate-700">
            <h2 className="text-xl font-semibold text-cyan-300 mb-4">2. Enter Your Design Phrase</h2>
            <PhraseInput 
              phrase={phrase}
              setPhrase={setPhrase}
              onSearch={handleSearch}
              isLoading={isLoading}
            />
          </div>

          <div className="bg-slate-800/50 rounded-xl shadow-lg p-6 border border-slate-700 min-h-[200px] flex flex-col justify-center">
            <h2 className="text-xl font-semibold text-cyan-300 mb-4">3. Results</h2>
            {isLoading ? (
              <div className="flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
              </div>
            ) : error ? (
              <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>
            ) : trademarks !== null ? (
              <ResultDisplay phrase={searchedPhrase} trademarks={trademarks} />
            ) : (
              <div className="text-center text-slate-400">
                <p>Results will appear here after you perform a search.</p>
              </div>
            )}
          </div>

          <div className="bg-yellow-900/30 text-yellow-200 border border-yellow-700 rounded-lg p-4 flex items-start space-x-3 mt-8">
            <div className="flex-shrink-0 pt-1">
              <InfoIcon />
            </div>
            <div>
              <h3 className="font-bold">Disclaimer</h3>
              <p className="text-sm">This tool is for informational purposes only and does not constitute legal advice. It uses an AI model to identify potential trademarks and may not be 100% accurate or complete. Always consult with a qualified legal professional before using a design for commercial purposes.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
