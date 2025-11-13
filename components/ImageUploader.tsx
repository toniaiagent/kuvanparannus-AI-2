import React, { useRef } from 'react';
import { type ImageFile } from '../types';
import { UploadIcon, TrashIcon } from './icons';
import ImageContainer from './ImageContainer';

interface ImageUploaderProps {
  imageFile: ImageFile | null;
  onImageUpload: (file: File) => void;
  onImageRemove: () => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ imageFile, onImageUpload, onImageRemove }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
    // Reset the input value to allow uploading the same file again
    if(event.target) {
        event.target.value = '';
    }
  };
  
  const onDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };
  
  const onDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
        onImageUpload(file);
    }
  };

  return (
    <ImageContainer title="Alkuperäinen Kuva">
      <div className="w-full h-full flex flex-col items-center justify-center relative">
        {!imageFile ? (
          <label 
            htmlFor="image-upload"
            className="flex flex-col items-center justify-center w-full h-full cursor-pointer group"
            onDragOver={onDragOver}
            onDrop={onDrop}
            >
            <input
              id="image-upload"
              ref={inputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp"
              className="hidden"
              onChange={handleFileChange}
            />
            <div className="text-center p-8 rounded-lg transition-colors group-hover:bg-slate-700/50">
              <UploadIcon className="mx-auto h-12 w-12 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              <p className="mt-2 text-sm text-slate-400">
                <span className="font-semibold text-cyan-400">Napsauta ladataksesi</span> tai vedä ja pudota
              </p>
              <p className="text-xs text-slate-500">PNG, JPG, WEBP</p>
            </div>
          </label>
        ) : (
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src={imageFile.previewUrl}
              alt="Uploaded preview"
              className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
            />
            <button
              onClick={onImageRemove}
              className="absolute top-2 right-2 p-2 bg-slate-900/70 rounded-full text-slate-300 hover:bg-red-500 hover:text-white transition-all duration-200"
              aria-label="Remove image"
            >
              <TrashIcon className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </ImageContainer>
  );
};

export default ImageUploader;
