import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-primary via-[#8b6df0] to-accent text-primary-foreground shadow-md hover:scale-[1.04] hover:shadow-lg hover:from-[#8b6df0] hover:via-primary hover:to-[#22d3ee] active:scale-95 dark:hover:to-accent',
        secondary:
          'border-2 border-primary bg-transparent text-primary hover:scale-[1.04] hover:bg-primary/10 active:scale-95',
        outline:
          'border border-border bg-card text-foreground hover:scale-[1.03] hover:border-primary hover:text-primary active:scale-95',
        ghost:
          'text-muted-foreground hover:scale-[1.03] hover:bg-muted hover:text-foreground active:scale-95',
        danger:
          'bg-gradient-to-r from-danger to-[#f97316] text-white shadow-md hover:scale-[1.04] hover:shadow-lg active:scale-95',
      },
      size: {
        default: 'h-11 px-6 py-2',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-13 px-8 py-3 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export function Button({ className, variant, size, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
