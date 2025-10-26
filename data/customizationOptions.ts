import type { CustomizationCategory } from '../types';

export const FASHION_CATEGORIES: CustomizationCategory[] = [
  {
    id: 'vibe',
    name: 'Overall Vibe',
    options: [
      { name: 'Keep Original', prompt: '' },
      { name: 'Street Style', prompt: 'A candid street style photograph, dynamic and urban background, natural pose.' },
      { name: 'Editorial High Fashion', prompt: 'An editorial high-fashion magazine cover shot, dramatic lighting, bold pose, avant-garde feel.' },
      { name: 'Minimalist Chic', prompt: 'A minimalist fashion look, clean monochromatic background, neutral color palette, simple yet elegant.' },
      { name: 'Vintage Film', prompt: 'A vintage film photograph look, with grainy texture, muted colors, and a nostalgic, timeless mood.' },
    ],
  },
  {
    id: 'clothing',
    name: 'Clothing Style',
    options: [
      { name: 'Keep Original', prompt: '' },
      { name: 'Sleek Cocktail Dress', prompt: 'Change the clothing to a sleek, form-fitting black cocktail dress, perfect for a sophisticated night out.' },
      { name: 'Glamorous Gown', prompt: 'Transform the clothing into a glamorous, figure-hugging evening gown, perhaps with a daring thigh-high slit or an open back.' },
      { name: 'Lace & Leather', prompt: 'Change the outfit to a stylish and edgy combination of a delicate lace top or bodysuit paired with fitted leather pants.' },
      { name: 'Silk Slip Dress', prompt: 'Change the clothing to an elegant and sensual silk slip dress that drapes beautifully and subtly over the body.' },
    ],
  },
  {
    id: 'lighting',
    name: 'Lighting & Scene',
    options: [
      { name: 'Keep Original', prompt: '' },
      { name: 'Studio Softbox', prompt: 'Recreate the lighting to be a classic studio setup using a large softbox, resulting in clean, even, and flattering light.' },
      { name: 'Golden Hour Glow', prompt: 'Re-light the entire scene with the warm, soft, and diffused glow of the golden hour just before sunset.' },
      { name: 'Dramatic Rim Light', prompt: 'Add a dramatic, powerful rim light from behind the subject to create a strong silhouette and highlight their edges.' },
      { name: 'Neon Cityscape', prompt: 'Place the subject in a vibrant, neon-lit cityscape at night, with reflections of the colorful lights on them.' },
    ],
  },
  {
    id: 'color',
    name: 'Color Palette',
    options: [
      { name: 'Keep Original', prompt: '' },
      { name: 'Monochromatic B&W', prompt: 'Convert the image to a striking, high-contrast black and white monochromatic palette.' },
      { name: 'Soft Pastels', prompt: 'Shift the color palette of the entire image to be dominated by soft, dreamy, and airy pastel hues.' },
      { name: 'Vibrant & Saturated', prompt: 'Boost the colors to be intensely vibrant and highly saturated for a bold, eye-catching, pop-art feel.' },
      { name: 'Warm Earth Tones', prompt: 'Adjust the colors to a warm, earthy-toned palette featuring rich browns, deep tans, and muted greens.' },
    ],
  },
];