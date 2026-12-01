import {MouseEvent, ReactNode, useRef, useState} from 'react';
import {useTheme} from '../hooks/useTheme';

interface AntiGravityCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function AntiGravityCard({
  children,
  className = '',
  maxTilt = 6,
}: AntiGravityCardProps) {
  const {isDark} = useTheme();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({rotateX: 0, rotateY: 0, glowX: 50, glowY: 50});
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const rotateY = (relX - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - relY) * maxTilt * 2;
    setTilt({
      rotateX,
      rotateY,
      glowX: relX * 100,
      glowY: relY * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({rotateX: 0, rotateY: 0, glowX: 50, glowY: 50});
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) translate3d(0, ${hovered ? '-4px' : '0px'}, 0)`,
        transition: hovered
          ? 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 550ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      className={`relative rounded-[24px] overflow-hidden ${className}`}
    >
      {/* Dynamic subtle liquid-glass light refraction following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: isDark
            ? `radial-gradient(420px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(235, 203, 139, 0.16), rgba(255, 103, 31, 0.09) 42%, transparent 72%)`
            : `radial-gradient(420px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(242, 103, 34, 0.12), rgba(245, 231, 210, 0.28) 44%, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}
