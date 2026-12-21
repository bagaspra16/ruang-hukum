'use client';

import { Toaster } from 'sonner';

export default function EditorialToaster() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: '#faf7f2',
          color: '#1c1917',
          border: '1px solid #dfd5c6',
          borderRadius: '2px',
          fontFamily: 'var(--font-inter), sans-serif',
          fontSize: '13px',
        },
      }}
    />
  );
}
