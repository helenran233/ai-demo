import { motion, useInView } from 'motion/react';
import { useRef, type ReactNode } from 'react';

interface FadeContentProps {
  children: ReactNode;
  className?: string;
  blur?: boolean;
  duration?: number;
  delay?: number;
  yOffset?: number;
  threshold?: number;
  easing?: [number, number, number, number];
}

export default function FadeContent({
  children,
  className = '',
  blur = false,
  duration = 1.15,
  delay = 0,
  yOffset = 56,
  threshold = 0.12,
  easing = [0.16, 1, 0.3, 1],
}: FadeContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        y: yOffset,
        filter: blur ? 'blur(10px)' : 'blur(0px)',
      }}
      animate={
        isInView
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y: yOffset, filter: blur ? 'blur(10px)' : 'blur(0px)' }
      }
      transition={{
        duration,
        delay,
        ease: easing,
      }}
      style={{ willChange: 'opacity, transform, filter' }}
    >
      {children}
    </motion.div>
  );
}
