import React from 'react';
import type { CategoryId, CustomizationCategory, Selections } from '../types';
import { CheckIcon } from './icons/CheckIcon';

interface StyleSelectorProps {
  categories: CustomizationCategory[];
  selections: Selections;
  onSelectionChange: (categoryId: CategoryId, optionName: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ categories, selections, onSelectionChange }) => {
  if (!categories || categories.length === 0 || Object.keys(selections).length === 0) {
    return null;
  }
  
  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
      <div className="space-y-6">
        {categories.map((category) => (
          <div key={category.id}>
            <h3 className="text-lg font-semibold text-foreground mb-3 px-1">{category.name}</h3>
            <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
              {category.options.map((option) => {
                const isSelected = selections[category.id] === option.name;
                return (
                  <button
                    key={option.name}
                    onClick={() => onSelectionChange(category.id, option.name)}
                    className={`flex-shrink-0 inline-flex items-center justify-center whitespace-nowrap gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background
                      ${
                        isSelected
                          ? 'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90'
                          : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                      }`}
                  >
                    {isSelected && <CheckIcon className="w-4 h-4" />}
                    {option.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};