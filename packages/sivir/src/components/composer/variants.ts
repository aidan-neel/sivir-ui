import { tv } from 'tailwind-variants';

export const shelfSurface = tv({
    base: 'sivir-collection-surface flex min-w-0 flex-col border-[length:var(--border-size)] border-border bg-[color-mix(in_srgb,var(--color-secondary)_55%,var(--color-background))] p-1 text-foreground',
    variants: {
        side: {
            top: 'rounded-t-[calc(var(--radius-md)+var(--spacing))] pb-1.5',
            bottom: 'rounded-b-[calc(var(--radius-md)+var(--spacing))] pt-1.5'
        }
    }
});

export const mentionTone = tv({
    variants: {
        tone: {
            neutral: 'bg-foreground/[0.08] text-foreground',
            primary:
                'bg-[color-mix(in_srgb,var(--color-primary)_14%,transparent)] text-[color-mix(in_oklab,var(--color-primary)_70%,var(--color-foreground))]',
            info: 'bg-info-soft text-[color-mix(in_oklab,var(--color-info)_55%,var(--color-foreground))]',
            success:
                'bg-success-soft text-[color-mix(in_oklab,var(--color-success)_60%,var(--color-foreground))]',
            warning:
                'bg-warning-soft text-[color-mix(in_oklab,var(--color-warning)_60%,var(--color-foreground))]'
        }
    },
    defaultVariants: {
        tone: 'neutral'
    }
});
