export interface ImageFile {
  file: File;
  previewUrl: string;
}

export type CategoryId = 'vibe' | 'clothing' | 'lighting' | 'color';

export interface CustomizationOption {
  name: string;
  prompt: string;
}

export interface CustomizationCategory {
  id: CategoryId;
  name: string;
  options: CustomizationOption[];
}

export type Selections = Record<CategoryId, string>;
