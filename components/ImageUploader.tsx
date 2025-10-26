import React, { useCallback, useEffect } from 'react';
import type { ImageFile } from '../types';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageUpload: (file: ImageFile | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {

  const processFile = useCallback((file: File | null) => {
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        onImageUpload(null);
        return;
      }
      const previewUrl = URL.createObjectURL(file);
      onImageUpload({ file, previewUrl });
    }
  }, [onImageUpload]);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    processFile(file || null);
  }, [processFile]);

  const handlePaste = useCallback((event: ClipboardEvent) => {
    const items = event.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          processFile(file);
          event.preventDefault();
          return;
        }
      }
    }
  }, [processFile]);

  useEffect(() => {
    document.addEventListener('paste', handlePaste);
    return () => {
      document.removeEventListener('paste', handlePaste);
    };
  }, [handlePaste]);

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center justify-center mt-4">
      <label htmlFor="file-upload" className="w-full min-h-[40vh] flex flex-col items-center justify-center p-8 border-2 border-dashed border-border rounded-2xl bg-card transition-colors hover:border-primary/50 hover:bg-accent cursor-pointer text-center">
        <UploadIcon className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground">Tap to Upload or Paste Image</h3>
        <p className="text-muted-foreground mt-2">or drag & drop</p>
      </label>
      <input
        id="file-upload"
        type="file"
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
        onChange={handleFileChange}
      />
    </div>
  );
};