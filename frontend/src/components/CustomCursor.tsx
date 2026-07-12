'use client';

import { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [text, setText] = useState('View');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if the device supports hovering (non-touch devices)
    const mediaQuery = window.matchMedia('(hover: hover)');
    if (!mediaQuery.matches) return;

    setVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Match navigation items, buttons, or custom work cards
      const interactive = target.closest('a, button, [role="button"], .group.cursor-pointer, .cursor-pointer');
      if (interactive) {
        setActive(true);
        // Custom text depending on the hovered element type
        if (
          interactive.classList.contains('group') || 
          interactive.getAttribute('href')?.startsWith('#work') ||
          interactive.closest('#work')
        ) {
          setText('View');
        } else {
          setText('Open');
        }
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const interactive = target.closest('a, button, [role="button"], .group.cursor-pointer, .cursor-pointer');
      if (interactive) {
        setActive(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      style={{
        width: active ? '100px' : '40px',
        height: active ? '100px' : '40px',
        backgroundColor: active ? '#ffffff' : '#f9cdcd',
        transform: 'translate(-50%, -50%)',
        transition: 'width 0.3s ease, height 0.3s ease, background-color 0.3s ease',
      }}
      className="fixed pointer-events-none z-[9999] rounded-full mix-blend-difference flex items-center justify-center left-0 top-0"
    >
      <span
        style={{
          opacity: active ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
        className="font-label-mono text-[10px] uppercase text-black font-medium"
      >
        {text}
      </span>
    </div>
  );
}
