
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">
        POD Trademark Checker
      </h1>
      <p className="mt-3 text-lg text-slate-300 max-w-2xl mx-auto">
        Analyze your design phrases for potential trademark conflicts across popular print-on-demand products.
      </p>
    </header>
  );
};
