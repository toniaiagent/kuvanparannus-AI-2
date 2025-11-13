import React from 'react';
import { WandIcon } from './icons';

interface EditControlsProps {
  customPrompt: string;
  setCustomPrompt: (prompt: string) => void;
  onProcessImage: (basePrompt: string) => void;
  isProcessing: boolean;
  isReady: boolean;
}

const basePromptRemoveBg = "Paranna tämän kuvan laatua ammattimaiseksi (paranna valaistusta, terävyyttä, värejä). Poista sitten tausta kokonaan ja korvaa se neutraalilla, vaaleanharmaalla studiotaustalla (#f0f0f0). Säilytä vain pääkohde.";
const basePromptCleanBg = "Ensin, paranna tämän kuvan yleistä laatua ammattimaiseksi: paranna valaistusta, lisää terävyyttä ja tasapainota värejä. Tämän jälkeen, tunnista kuvasta pääkohde ja korvaa tausta uudella, siistillä taustalla. Uuden taustan tulee olla yksinkertainen ja sumennettu versio alkuperäisen taustan väreistä, ilman häiritseviä yksityiskohtia. Varmista, että pääkohde pysyy terävänä ja selkeänä.";
const basePromptEnhanceOnly = "Paranna merkittävästi tämän kuvan laatua, jotta se näyttää ammattimaiselta ja korkealaatuiselta. Keskity valaistuksen, terävyyden ja väritasapainon parantamiseen. Korjaa mahdolliset kohina- tai värivirheet. Jos annan lisäohjeita, toteuta ne tämän perusparannuksen jälkeen.";


const EditControls: React.FC<EditControlsProps> = ({
  customPrompt,
  setCustomPrompt,
  onProcessImage,
  isProcessing,
  isReady,
}) => {
  return (
    <div className="flex flex-col gap-6 p-4 md:p-6 bg-slate-800 rounded-xl border border-slate-700">
      <div>
        <h3 className="text-lg font-semibold text-cyan-400 mb-3">Valmiit toiminnot</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ActionButton
            label="Poista tausta"
            onClick={() => onProcessImage(basePromptRemoveBg)}
            disabled={!isReady || isProcessing}
          />
          <ActionButton
            label="Siisti tausta"
            onClick={() => onProcessImage(basePromptCleanBg)}
            disabled={!isReady || isProcessing}
          />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-cyan-400 mb-3">Omat muokkaustoiveet</h3>
        <textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="Esim. 'Vaihda tuotteen väri siniseksi' tai 'Lisää taustalle moderni toimisto'"
          className="w-full h-24 p-3 bg-slate-900/50 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors placeholder-slate-500"
          disabled={!isReady || isProcessing}
        />
      </div>
      <button
        onClick={() => onProcessImage(basePromptEnhanceOnly + " " + customPrompt)}
        disabled={!isReady || isProcessing}
        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold rounded-lg shadow-lg hover:from-cyan-600 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
      >
        <WandIcon className="w-6 h-6" />
        {isProcessing ? 'Käsitellään...' : 'Paranna kuva & Toteuta toive'}
      </button>
    </div>
  );
};

const ActionButton: React.FC<{ label: string; onClick: () => void; disabled: boolean }> = ({ label, onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className="px-4 py-3 bg-slate-700 text-slate-200 font-semibold rounded-md hover:bg-cyan-500 hover:text-slate-900 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
  >
    {label}
  </button>
);

export default EditControls;