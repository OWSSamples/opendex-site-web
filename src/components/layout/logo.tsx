import React from 'react';

// ... existing code ... (mantén los icons si los necesitas, pero usaremos la imagen)

export function Logo({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-x-3 text-slate-500">
      <img src="/public/assets-for-opendex/logo-for-opendex-blue.png" alt="Opendex Identity Platform Logo" style={{height: '70px', width: '70px', objectFit: 'contain'}} />
    </div>
  );
}
