import React, { useRef } from 'react';

/**
 * SpotlightCard
 * Architectural surface with smooth cursor-tracked radial light sheen.
 * Strictly preserves the #121215 + zinc + #38bdf8 palette.
 */
export default function SpotlightCard({
  children,
  className = '',
  as: Component = 'div',
  onClick,
  ...props
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-surface ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
