import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center w-full max-w-3xl mx-auto pt-8 pb-6 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground">
        Studio Shot AI
      </h1>
      <p className="mt-2 text-base text-muted-foreground">
        Turn your photos into pro-quality shots.
      </p>
    </header>
  );
};