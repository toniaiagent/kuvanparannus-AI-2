import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import EditControls from './components/EditControls';
import ResultDisplay from './components/ResultDisplay';
import { type ImageFile } from './types';
import { fileToBase64 } from './utils/imageUtils';
import { editImage } from './services/geminiService';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<ImageFile | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [previousEditedImage, setPreviousEditedImage] = useState<string | null | undefined>(undefined);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
        setError('Tiedostotyyppi ei ole tuettu. Valitse PNG, JPG tai WEBP.');
        return;
    }
    setError(null);
    setEditedImage(null);
    setPreviousEditedImage(undefined);
    setImageFile({
      file,
      previewUrl: URL.createObjectURL(file),
    });
  };

  const handleImageRemove = () => {
    if (imageFile) {
        URL.revokeObjectURL(imageFile.previewUrl);
    }
    setImageFile(null);
    setEditedImage(null);
    setPreviousEditedImage(undefined);
    setCustomPrompt(''); // Clear custom prompt
    setError(null);
  };
  
  const handleProcessImage = async (prompt: string) => {
    // Use the latest edited image as source if it exists, otherwise use the original.
    const sourceImage = editedImage || (imageFile ? await fileToBase64(imageFile.file) : null);

    if (!sourceImage) {
      setError('Lataa kuva ensin.');
      return;
    }
    
    const mimeMatch = sourceImage.match(/^data:(image\/[a-z]+);base64,/);
    if (!mimeMatch) {
        setError('Virheellinen kuvadata. Kokeile ladata kuva uudelleen.');
        return;
    }
    const mimeType = mimeMatch[1];

    const imageBeforeProcessing = editedImage;
    setIsLoading(true);
    setError(null);

    try {
      const resultImage = await editImage(sourceImage, mimeType, prompt);
      setEditedImage(resultImage);
      setPreviousEditedImage(imageBeforeProcessing);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('Tapahtui tuntematon virhe.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleUndo = () => {
    setEditedImage(previousEditedImage as string | null);
    setPreviousEditedImage(undefined);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Column 1: Uploader */}
          <div className="lg:col-span-1">
            <ImageUploader 
              imageFile={imageFile} 
              onImageUpload={handleImageUpload}
              onImageRemove={handleImageRemove}
            />
          </div>

          {/* Column 2: Controls */}
          <div className="lg:col-span-1 flex flex-col justify-center">
            <EditControls
              customPrompt={customPrompt}
              setCustomPrompt={setCustomPrompt}
              onProcessImage={handleProcessImage}
              isProcessing={isLoading}
              isReady={!!imageFile}
            />
          </div>
          
          {/* Column 3: Result */}
          <div className="lg:col-span-1">
            <ResultDisplay 
              editedImage={editedImage} 
              isLoading={isLoading} 
              error={error}
              onUndo={handleUndo}
              canUndo={previousEditedImage !== undefined}
            />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;