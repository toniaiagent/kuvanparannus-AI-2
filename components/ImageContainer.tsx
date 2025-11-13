import React from 'react';

interface ImageContainerProps {
  title: string;
  children: React.ReactNode;
}

const ImageContainer: React.FC<ImageContainerProps> = ({ title, children }) => {
  return (
    <div className="bg-slate-800/50 rounded-xl p-4 flex flex-col items-center justify-center w-full h-full min-h-[300px] md:min-h-[400px] lg:min-h-[500px] border-2 border-dashed border-slate-700 transition-all duration-300">
      <h2 className="text-lg font-semibold text-slate-400 mb-4">{title}</h2>
      {children}
    </div>
  );
};

export default ImageContainer;
