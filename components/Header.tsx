import React from 'react';
import { WandIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6 border-b border-slate-700">
      <div className="flex items-center justify-center gap-4 mb-2">
        <WandIcon className="w-10 h-10 text-cyan-400" />
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-500">
          Kuvanparannus AI
        </h1>
      </div>
      <p className="text-slate-400 max-w-2xl mx-auto">
        Lataa vanhentunut tai epäsiisti tuote- tai tuotantotilakuva ja anna tekoälyn modernisoida se ammattimaiseksi.
      </p>
    </header>
  );
};

export default Header;
