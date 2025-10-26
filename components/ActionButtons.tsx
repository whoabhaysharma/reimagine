import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ActionButtonsProps {
  onGenerate: () => void;
  onClear: () => void;
  isGenerating: boolean;
  hasImage: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ onGenerate, onClear, isGenerating, hasImage }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-t border-border p-4 md:relative md:bg-transparent md:border-none md:p-0 md:mt-8">
      <div className="flex items-center justify-center gap-4 max-w-2xl mx-auto">
        <button
          onClick={onClear}
          disabled={isGenerating}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 disabled:opacity-50"
          aria-label="Start Over"
        >
          <TrashIcon className="w-5 h-5" />
          <span className="hidden sm:inline">Start Over</span>
        </button>
        <button
          onClick={onGenerate}
          disabled={isGenerating || !hasImage}
          className="flex-grow flex items-center justify-center gap-3 px-8 py-3 bg-primary text-primary-foreground font-bold text-lg rounded-lg shadow-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed disabled:shadow-none"
        >
          <SparklesIcon className="w-6 h-6" />
          {isGenerating ? 'Generating...' : 'Enhance Image'}
        </button>
      </div>
    </div>
  );
};