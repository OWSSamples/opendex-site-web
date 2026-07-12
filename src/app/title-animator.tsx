'use client';

import { useEffect } from 'react';

export default function TitleAnimator() {
  useEffect(() => {
    const text = "Unlock New Opportunities   "; // Añade más espacios si quieres un loop más largo y suave
    let i = 0;
    let lastTime = 0;
    const speed = 300; // Milisegundos por paso, ajusta para más lento (e.g., 500)

    function animate(time) {
      if (time - lastTime >= speed) {
        document.title = text.substring(i) + text.substring(0, i);
        i = (i + 1) % text.length;
        lastTime = time;
      }
      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

    return () => {}; // No need to clean up requestAnimationFrame as it stops when component unmounts
  }, []);

  return null;
}