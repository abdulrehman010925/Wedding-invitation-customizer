import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  href?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  onClick,
  type = 'button',
  href,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.25, y: y * 0.25 });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const shared = {
    className: cn(
      'relative inline-flex items-center justify-center gap-2 overflow-hidden',
      'rounded-full px-8 py-3.5 text-sm uppercase tracking-[0.2em]',
      'border border-champagne-blush/30 bg-champagne-blush/10 text-champagne-blush',
      'backdrop-blur-md transition-colors duration-300',
      'hover:bg-champagne-blush/20 hover:border-champagne-blush/50',
      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-blush',
      className
    ),
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    style: { transform: `translate(${offset.x}px, ${offset.y}px)` },
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        {...shared}
        whileTap={{ scale: 0.97 }}
      >
        <Ripple />
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      {...shared}
      whileTap={{ scale: 0.97 }}
    >
      <Ripple />
      {children}
    </motion.button>
  );
}

function Ripple() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-active:opacity-100"
      style={{
        background:
          'radial-gradient(circle at center, rgba(232,213,196,0.25) 0%, transparent 70%)',
      }}
    />
  );
}
