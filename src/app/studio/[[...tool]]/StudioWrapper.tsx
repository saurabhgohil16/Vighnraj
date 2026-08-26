'use client';

import { useEffect } from 'react';
import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';

export default function StudioWrapper() {
  useEffect(() => {
    // The Cloudinary widget or Sanity plugins may inject iframes with strict sandbox attributes.
    // This observer intercepts those iframes and forcefully adds 'allow-scripts' to prevent freezing.
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of Array.from(mutation.addedNodes)) {
          // If the node is an iframe or contains iframes
          if (node instanceof HTMLElement) {
            const iframes = node.tagName === 'IFRAME' ? [node] : node.querySelectorAll('iframe');
            
            iframes.forEach((iframe) => {
              if (iframe.hasAttribute('sandbox')) {
                const currentSandbox = iframe.getAttribute('sandbox') || '';
                // If it is missing allow-scripts, we patch it
                if (!currentSandbox.includes('allow-scripts')) {
                  iframe.setAttribute('sandbox', `${currentSandbox} allow-scripts allow-same-origin allow-popups`.trim());
                }
              }
            });
          }
        }
      }
    });

    observer.observe(document.documentElement, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return <NextStudio config={config} />;
}
