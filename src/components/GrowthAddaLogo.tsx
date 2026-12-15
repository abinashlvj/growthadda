import logoLight from '../assets/growth-adda-logo-light.svg';
import logoDark from '../assets/growth-adda-logo-dark.svg';

interface GrowthAddaLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function GrowthAddaLogo({
  variant = 'light',
  className = 'h-7 sm:h-9 md:h-10 w-auto max-w-full object-contain',
}: GrowthAddaLogoProps) {
  return (
    <img
      src={variant === 'dark' ? logoDark : logoLight}
      alt="growthadda — Learn . Upskill . Grow"
      className={className}
    />
  );
}
