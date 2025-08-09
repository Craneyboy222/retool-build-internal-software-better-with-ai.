import React from 'react';

export const showToast = (message: string, type: 'success' | 'error' | 'info') => {
  // Implement UI toast message logic here
  console.log(`[${type.toUpperCase()}] ${message}`);
};