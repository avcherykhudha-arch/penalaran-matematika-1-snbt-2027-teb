import { ReactNode } from 'react';

interface WaveCardProps {
  children: ReactNode;
  variant?: 'azure' | 'teal' | 'violet';
  className?: string;
  innerClassName?: string;
  id?: string;
}

/**
 * Animated colorful mechanical-wave outline card.
 * The moving light wave stays strictly on the 2px perimeter border,
 * never passing across the text inside.
 */
export function WaveCard({
  children,
  variant = 'azure',
  className = '',
  innerClassName = '',
  id,
}: WaveCardProps) {
  const variantClass =
    variant === 'teal'
      ? 'wave-outline-card wave-outline-card--teal'
      : variant === 'violet'
        ? 'wave-outline-card wave-outline-card--violet'
        : 'wave-outline-card';

  return (
    <div id={id} className={`${variantClass} ${className}`}>
      <div className={`wave-outline-inner ${innerClassName}`}>{children}</div>
    </div>
  );
}
