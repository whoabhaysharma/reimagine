import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ImageDisplay } from './components/ImageDisplay';
import { ActionButtons } from './components/ActionButtons';
import { StyleSelector } from './components/StyleSelector';
import { transformImage } from './services/geminiService';
import { FASHION_CATEGORIES } from './data/customizationOptions';
import type { ImageFile, Selections, CategoryId } from './types';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<ImageFile | null>(null);
  const [displayUrl, setDisplayUrl] = useState<string | null>(null);
  const [imageTitle, setImageTitle] = useState<string>('Original');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selections, setSelections] = useState<Selections>({} as Selections);

  const handleImageUpload = useCallback((file: ImageFile | null) => {
    if (file) {
      setImageFile(file);
      setDisplayUrl(file.previewUrl);
      setImageTitle('Original');
      setError(null);

      const initialSelections = FASHION_CATEGORIES.reduce((acc, category) => {
        acc[category.id] = 'Keep Original';
        return acc;
      }, {} as Selections);
      setSelections(initialSelections);
    }
  }, []);
  
  const handleSelectionChange = (categoryId: CategoryId, optionName: string) => {
    setSelections(prev => ({ ...prev, [categoryId]: optionName }));
  };

  const handleGeneration = useCallback(async () => {
    if (!imageFile) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    
    const promptParts: string[] = [];

    FASHION_CATEGORIES.forEach(category => {
        const selectedOptionName = selections[category.id];
        if(selectedOptionName && selectedOptionName !== 'Keep Original') {
            const option = category.options.find(o => o.name === selectedOptionName);
            if (option?.prompt) {
              promptParts.push(option.prompt);
            }
        }
    });

    let finalPrompt;
    if (promptParts.length === 0) {
      finalPrompt = "Perform a gentle, professional photo retouching. Improve lighting, color balance, and sharpness to make the image look like it was taken with a high-quality DSLR camera in a studio. Make subtle improvements to hair and expression if needed, but do not change the core features.";
    } else {
      finalPrompt = promptParts.join('. ');
    }
    
    finalPrompt += " Crucially, the subject's face and unique facial features must be perfectly preserved unless a specific expression or hair change is requested. The goal is to see the same person with the requested modifications, not to create a different person. The final image should be beautiful, realistic, and look like a professional photograph. Do not add any text or watermarks.";

    try {
      const enhancedImage = await transformImage(imageFile, finalPrompt);
      setDisplayUrl(enhancedImage);
      setImageTitle('Studio Quality');
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred during image generation.";
      console.error(errorMessage);
      setError(`Failed to generate image. Please try again. Details: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, selections]);

  const handleClear = () => {
    setImageFile(null);
    setDisplayUrl(null);
    setError(null);
    setIsLoading(false);
    setSelections({} as Selections);
    setImageTitle('Original');
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      <Header />
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 pb-32 sm:pb-28">
        {!imageFile && <ImageUploader onImageUpload={handleImageUpload} />}
        
        {imageFile && (
          <div className="w-full flex flex-col items-center">
            <div className="w-full max-w-xl">
              <ImageDisplay
                title={imageTitle}
                imageUrl={displayUrl}
                originalImageUrl={imageFile.previewUrl}
                isLoading={isLoading}
              />
            </div>
            
            <StyleSelector
              categories={FASHION_CATEGORIES}
              selections={selections} 
              onSelectionChange={handleSelectionChange}
            />
          </div>
        )}

        {error && (
            <div className="mt-6 w-full max-w-3xl mx-auto bg-red-900/30 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
                <p><strong>Error:</strong> {error}</p>
            </div>
        )}
      </main>
      
      {imageFile && (
          <ActionButtons
            onGenerate={handleGeneration}
            onClear={handleClear}
            isGenerating={isLoading}
            hasImage={!!imageFile}
          />
      )}

      <footer className="text-center text-muted-foreground text-xs py-4">
        <p>Powered by Gemini. Images are not stored.</p>
      </footer>
    </div>
  );
};

export default App;