import React from 'react';
import { PhotoIcon } from './icons/PhotoIcon';
import { LoadingSpinner } from './icons/LoadingSpinner';

interface ImageDisplayProps {
  title: string;
  imageUrl: string | null;
  isLoading?: boolean;
  originalImageUrl?: string;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageUrl, isLoading = false, originalImageUrl }) => {
  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-xl font-semibold mb-3 text-foreground">{title}</h2>
      <div className="aspect-[4/5] w-full bg-card rounded-xl overflow-hidden flex items-center justify-center border border-border shadow-md">
        {isLoading && originalImageUrl ? (
          <div className="relative w-full h-full flex flex-col items-center justify-center text-foreground overflow-hidden">
            {/* Blurred and dimmed background */}
            <img
              src={originalImageUrl}
              alt="Processing backdrop"
              className="absolute inset-0 w-full h-full object-cover filter blur-md brightness-50 scale-110"
            />
            <div className="relative flex flex-col items-center justify-center text-center text-white z-10">
                <LoadingSpinner className="w-12 h-12 animate-spin"/>
                <p className="mt-4 text-lg font-medium tracking-wide drop-shadow-md">Enhancing...</p>
            </div>
          </div>

        ) : imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center text-muted-foreground p-4 text-center">
            <PhotoIcon className="w-16 h-16" />
            <p className="mt-4 text-lg">Your enhanced image will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};