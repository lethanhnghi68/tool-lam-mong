import React from 'react';
import { SparklesIcon, DownloadIcon } from './icons';

interface ResultDisplayProps {
  loading: boolean;
  generatedImages: string[] | null;
  texts: {
    loading_message: string;
    result_placeholder: string;
    download_button_label: string;
  };
  onDownload: (imageData: string) => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ loading, generatedImages, texts, onDownload }) => {
  return (
    <div className="aspect-square bg-secondary/50 rounded-lg flex items-center justify-center p-2 relative overflow-hidden border border-accent/10">
      {loading && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center text-center z-10 p-4">
          <svg className="animate-spin h-10 w-10 text-highlight mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-lg font-semibold text-accent">{texts.loading_message}</p>
        </div>
      )}
      {generatedImages && generatedImages.length > 0 ? (
        <div className={`w-full h-full grid gap-2 ${generatedImages.length > 2 ? 'grid-cols-2 grid-rows-2' : (generatedImages.length === 2 ? 'grid-cols-2 grid-rows-1' : 'grid-cols-1 grid-rows-1')}`}>
            {generatedImages.map((image, index) => (
                <div key={index} className="relative group rounded-md overflow-hidden">
                    <img src={`data:image/jpeg;base64,${image}`} alt={`Generated Nail Design ${index + 1}`} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <button
                            onClick={() => onDownload(image)}
                            className="bg-primary hover:bg-highlight text-white font-bold p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-primary/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-highlight"
                            aria-label={texts.download_button_label}
                        >
                            <DownloadIcon className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
      ) : (
        !loading && (
          <div className="text-center text-accent/60">
            <SparklesIcon className="mx-auto h-16 w-16 text-accent/40" />
            <p className="mt-2">{texts.result_placeholder}</p>
          </div>
        )
      )}
    </div>
  );
};

export default ResultDisplay;