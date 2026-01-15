'use client';

import { useEffect } from 'react';

// List of attributes to remove
const attributesToRemove = [
  'data-gr-ext-installed',
  'data-new-gr-c-s-check-loaded',
  'cz-shortcut-listen',
  'data-grammarly-extension'
];

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Function to remove all extension-added attributes
    const cleanup = () => {
      // Remove attributes from document and body
      attributesToRemove.forEach(attr => {
        document.documentElement.removeAttribute(attr);
        document.body.removeAttribute(attr);
      });

      // Remove attributes from all elements
      document.querySelectorAll('*').forEach(element => {
        attributesToRemove.forEach(attr => {
          element.removeAttribute(attr);
        });
      });
    };

    // Run cleanup immediately
    cleanup();

    // Set up mutation observer to handle dynamically added attributes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && 
            attributesToRemove.includes(mutation.attributeName || '')) {
          const element = mutation.target as Element;
          element.removeAttribute(mutation.attributeName || '');
        }
      });
    });

    // Observe the entire document for attribute changes
    observer.observe(document.documentElement, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: attributesToRemove
    });

    return () => observer.disconnect();
  }, []);

  return children;
} 