import React from 'react';

export default function OrnamentGenerator({ size=50, color='#d4af37' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" stroke={color} strokeWidth="4" fill="none" />
      <path d="M50 5 L50 95 M5 50 L95 50" stroke={color} strokeWidth="2"/>
      <circle cx="50" cy="50" r="10" fill={color} />
    </svg>
  );
}
