import React from 'react';
import ImageContainer from './ImageContainer';
import { UndoIcon } from './icons';

interface ResultDisplayProps {
  editedImage: string | null;
  isLoading: boolean;
  error: string | null;
  onUndo: () => void;
  canUndo: boolean;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-slate-300">
        <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-lg">Tekoäly taikoo kuvaa...</p>
        <p className="text-sm text-slate-400">Tämä voi kestää hetken.</p>
    </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ editedImage, isLoading, error, onUndo, canUndo }) => {
  return (
    <ImageContainer title="Lopputulos">
      <div className="w-full h-full flex items-center justify-center relative">
        {/* Base image display */}
        {editedImage && (
          <img
            src={editedImage}
            alt="Edited result"
            className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
          />
        )}

        {/* Placeholder when no image and not loading */}
        {!editedImage && !isLoading && (
          <div className="text-center text-slate-500">
            <p>Paranneltu kuva ilmestyy tähän.</p>
          </div>
        )}

        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-slate-800/80 flex items-center justify-center rounded-xl backdrop-blur-sm transition-opacity duration-300">
            <LoadingSpinner />
          </div>
        )}
        
        {/* Error banner overlay */}
        {error && !isLoading && (
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-red-900/80 text-center text-red-200 text-sm rounded-b-xl backdrop-blur-sm">
                <p><span className="font-bold">Virhe:</span> {error}</p>
            </div>
        )}

        {/* Action buttons on top of the image */}
        {editedImage && !isLoading && (
            <>
                {canUndo && (
                  <button
                    onClick={onUndo}
                    className="absolute top-2 left-2 p-2 bg-slate-900/70 rounded-full text-slate-300 hover:bg-yellow-500 hover:text-slate-900 transition-all duration-200"
                    aria-label="Kumoa muokkaus"
                  >
                    <UndoIcon className="w-5 h-5" />
                  </button>
                )}
                <a
                  href={editedImage}
                  download="parannettu-kuva.png"
                  className="absolute bottom-4 right-4 px-4 py-2 bg-slate-900/70 rounded-md text-slate-200 hover:bg-cyan-500 hover:text-slate-900 transition-colors"
                >
                  Lataa kuva
                </a>
            </>
        )}
      </div>
    </ImageContainer>
  );
};

export default ResultDisplay;