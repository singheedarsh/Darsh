
import React, { useState, useCallback } from 'react';

interface ResultDisplayProps {
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
  originalImagePreview: string | null;
}

const Placeholder: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Your new look will appear here</h3>
    <p className="max-w-xs mt-1 text-sm">Upload a photo and describe a style to see the magic happen!</p>
  </div>
);

const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400">
     <svg className="animate-spin h-12 w-12 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mt-4">Generating your new look...</h3>
    <p className="max-w-xs mt-1 text-sm">This can take a moment. The AI is working its magic!</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex flex-col items-center justify-center h-full text-center text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <h3 className="font-bold">Oops! Something went wrong.</h3>
    <p className="text-sm mt-1">{message}</p>
  </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ generatedImage, isLoading, error, originalImagePreview }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyClick = useCallback(async () => {
    if (!generatedImage) return;

    try {
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const item = new ClipboardItem({ [blob.type]: blob });
      await navigator.clipboard.write([item]);

      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy image: ", err);
      alert("Failed to copy image to clipboard. Your browser might not support this feature or permissions might be denied.");
    }
  }, [generatedImage]);

  return (
    <div className="w-full h-full flex flex-col">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 flex-shrink-0">3. See The Result</h2>
      <div className="w-full aspect-square bg-gray-100 dark:bg-gray-900/50 rounded-xl flex items-center justify-center flex-grow">
        {isLoading && <Loader />}
        {!isLoading && error && <ErrorDisplay message={error} />}
        {!isLoading && !error && generatedImage && (
           <div className="w-full h-full relative group">
             <img src={generatedImage} alt="Generated style" className="w-full h-full object-cover rounded-lg"/>
             
              <button
                onClick={handleCopyClick}
                className="absolute top-2 right-2 z-10 bg-black/60 text-white p-2 rounded-full hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition-all duration-200"
                aria-label="Copy image"
                title={isCopied ? "Copied!" : "Copy image"}
              >
                {isCopied ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>

             {originalImagePreview && (
                <div className="absolute inset-0">
                    <img src={originalImagePreview} alt="Original photo" className="w-full h-full object-cover rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                    <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">Original</div>
                </div>
             )}
            <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full opacity-100 group-hover:opacity-0 transition-opacity">Hover to see original</div>
          </div>
        )}
        {!isLoading && !error && !generatedImage && <Placeholder />}
      </div>
    </div>
  );
};

export default ResultDisplay;
