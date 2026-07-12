import React from 'react';
import { opendexAssets } from '@/lib/opendex-assets';

// ... existing code ... (mantén los icons si los necesitas, pero usaremos la imagen)

export function Logo({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-x-3 text-slate-500">
      <img src={opendexAssets.logoBlue} alt="Opendex Identity Platform Logo" style={{height: '70px', width: '70px', objectFit: 'contain'}} />
    </div>
  );
}
