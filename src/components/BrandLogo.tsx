import { cn } from '@/src/utils/cn';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-7 w-7',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
} as const;

export function BrandLogo({ size = 'md', showWordmark = true, className }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2 shrink-0 whitespace-nowrap', className)}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn(SIZE_CLASSES[size], 'shrink-0 text-mint-600 dark:text-mint')}
      >
        <ellipse cx="9.2" cy="14.5" rx="3.3" ry="4.2" transform="rotate(-18 9.2 14.5)" fill="currentColor" />
        <ellipse cx="14.7" cy="9.2" rx="3.1" ry="4.2" transform="rotate(-7 14.7 9.2)" fill="currentColor" />
        <ellipse cx="21.3" cy="9.2" rx="3.1" ry="4.2" transform="rotate(7 21.3 9.2)" fill="currentColor" />
        <ellipse cx="26.8" cy="14.5" rx="3.3" ry="4.2" transform="rotate(18 26.8 14.5)" fill="currentColor" />
        <path
          d="M18 16.5C13.6 16.5 9.8 20.6 9.8 24.4C9.8 27.6 12.1 29.4 14.8 29.4C16.2 29.4 17.1 28.7 18 28.7C18.9 28.7 19.8 29.4 21.2 29.4C23.9 29.4 26.2 27.6 26.2 24.4C26.2 20.6 22.4 16.5 18 16.5Z"
          fill="currentColor"
        />
      </svg>
      {showWordmark && (
        <span className="text-[21px] font-extrabold tracking-tight text-plum-900 dark:text-cream">
          هاپگو
        </span>
      )}
    </span>
  );
}
