import React from 'react';

// Data URI SVG local luxury brand placeholder graphic
export const FALLBACK_IMAGE = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800" fill="none"><rect width="800" height="800" fill="%2311100F"/><rect x="20" y="20" width="760" height="760" rx="16" stroke="%23C6A15B" stroke-opacity="0.25" stroke-width="1.5"/><rect x="36" y="36" width="728" height="728" rx="10" stroke="%23C6A15B" stroke-opacity="0.12" stroke-width="1" stroke-dasharray="6 6"/><path d="M40 70 V40 H70" stroke="%23C6A15B" stroke-opacity="0.5" stroke-width="2"/><path d="M760 70 V40 H730" stroke="%23C6A15B" stroke-opacity="0.5" stroke-width="2"/><path d="M40 730 V760 H70" stroke="%23C6A15B" stroke-opacity="0.5" stroke-width="2"/><path d="M760 730 V760 H730" stroke="%23C6A15B" stroke-opacity="0.5" stroke-width="2"/><circle cx="400" cy="350" r="72" fill="%231A1816" stroke="%23C6A15B" stroke-opacity="0.4" stroke-width="1.5"/><circle cx="400" cy="350" r="60" fill="none" stroke="%23C6A15B" stroke-opacity="0.2" stroke-width="1"/><text x="400" y="372" text-anchor="middle" fill="%23C6A15B" font-family="Georgia, serif" font-size="64" font-weight="600" letter-spacing="2">S</text><text x="400" y="470" text-anchor="middle" fill="%23F5F0E8" font-family="Georgia, serif" font-size="28" font-weight="300" letter-spacing="8">SHILP DECOR</text><text x="400" y="505" text-anchor="middle" fill="%23C6A15B" font-family="monospace" font-size="11" font-weight="400" letter-spacing="4" opacity="0.85">INDORE • CURATED PIECE</text><line x1="320" y1="535" x2="480" y2="535" stroke="%23C6A15B" stroke-opacity="0.3" stroke-width="1"/></svg>`;

export const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = '/placeholder.svg';
};

