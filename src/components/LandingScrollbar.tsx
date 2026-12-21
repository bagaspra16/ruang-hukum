'use client';

import { useEffect, useRef } from 'react';

const RANGE = 1000;

export default function LandingScrollbar() {
  const slider = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const control = slider.current;
    if (!control) return;
    const media = window.matchMedia('(pointer: fine) and (forced-colors: none)');
    let frame = 0;

    function sync() {
      if (!control) return;
      const viewport = root.clientHeight;
      const distance = root.scrollHeight - viewport;
      const visible = media.matches && distance > 1;
      root.toggleAttribute('data-rh-overlay-scrollbar', visible);
      control.hidden = !visible;
      if (!visible) return;
      control.value = String(Math.round(Math.min(1, Math.max(0, window.scrollY / distance)) * RANGE));
      control.style.setProperty('--rh-thumb-size', `${Math.max(34, viewport * viewport / root.scrollHeight)}px`);
    }

    function queue() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        sync();
      });
    }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    media.addEventListener('change', queue);
    const observer = new ResizeObserver(queue);
    observer.observe(document.body);
    sync();

    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      media.removeEventListener('change', queue);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      root.removeAttribute('data-rh-overlay-scrollbar');
    };
  }, []);

  return (
    <input
      ref={slider}
      className="rh-overlay-scrollbar"
      type="range"
      min={0}
      max={RANGE}
      step={10}
      defaultValue={0}
      aria-label="Posisi gulir halaman"
      aria-orientation="vertical"
      hidden
      onInput={(event) => {
        const root = document.documentElement;
        window.scrollTo({
          top: (root.scrollHeight - root.clientHeight) * event.currentTarget.valueAsNumber / RANGE,
          behavior: 'instant',
        });
      }}
    />
  );
}
