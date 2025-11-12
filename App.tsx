
import React, { useState, useCallback } from 'react';
import { type ImageFile } from './types';
import { generateStyledImage } from './services/geminiService';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import PromptInput from './components/PromptInput';
import ResultDisplay from './components/ResultDisplay';

function App() {
  const [uploadedImage, setUploadedImage] = useState<ImageFile | null>(null);
  const [prompt, setPrompt] = useState<string>('a denim jacket and sunglasses');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback((imageFile: ImageFile) => {
    setUploadedImage(imageFile);
    setGeneratedImage(null);
    setError(null);
  }, []);
  
  const handleGenerateClick = useCallback(async () => {
    if (!uploadedImage) {
      setError("Please upload a photo of yourself first.");
      return;
    }
    if (!prompt.trim()) {
      setError("Please describe the style change you'd like to see.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const [header, base64Data] = uploadedImage.previewUrl.split(',');
      if (!header || !base64Data) {
        throw new Error("Invalid image file. Please upload a different photo.");
      }
      const mimeTypeMatch = header.match(/:(.*?);/);
      if (!mimeTypeMatch || !mimeTypeMatch[1]) {
        throw new Error("Could not determine image type. Please use a standard format like JPG or PNG.");
      }
      const mimeType = mimeTypeMatch[1];
      
      const result = await generateStyledImage(base64Data, mimeType, prompt);
      setGeneratedImage(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, prompt]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <Header />
        <main className="mt-8 bg-white dark:bg-gray-800/50 rounded-2xl shadow-2xl shadow-primary-500/10 dark:shadow-black/20 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Input Section */}
            <div className="p-8 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-gray-700 flex flex-col gap-8">
              <ImageUploader 
                uploadedImage={uploadedImage}
                onImageUpload={handleImageUpload}
                isLoading={isLoading}
              />
              <PromptInput
                prompt={prompt}
                onPromptChange={setPrompt}
                onGenerate={handleGenerateClick}
                isLoading={isLoading}
                hasImage={!!uploadedImage}
              />
            </div>
            {/* Output Section */}
            <div className="p-8 min-h-[400px] lg:min-h-0">
              <ResultDisplay
                generatedImage={generatedImage}
                isLoading={isLoading}
                error={error}
                originalImagePreview={uploadedImage?.previewUrl}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
