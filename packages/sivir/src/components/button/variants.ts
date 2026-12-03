import { tv } from 'tailwind-variants';

export const button = tv({
    base: 'sivir-press inline-flex h-[calc(var(--size-button-md,var(--size-control-md))-var(--size-hairline))] hover:cursor-[var(--ui-cursor-interactive)] items-center justify-center gap-2 whitespace-nowrap select-none rounded-[var(--radius-lg)] px-[var(--padding-button-x,calc(var(--spacing)*3+var(--size-hairline)))] [font-size:var(--font-size-button)] [font-weight:var(--font-weight-button)] [letter-spacing:var(--tracking-button)] leading-none antialiased transition-[background-color,border-color,color,box-shadow,transform,scale] [transition-duration:var(--motion-duration-hover),var(--motion-duration-hover),var(--motion-duration-hover),var(--motion-duration-press),var(--motion-duration-press),var(--motion-duration-press)] ease-[var(--ease-press)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-0 focus-visible:shadow-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-[var(--opacity-disabled)] aria-disabled:cursor-default [&_svg]:pointer-events-none [&_svg:not([class*="size-"])]:size-4 [&_svg]:shrink-0 [&_.truncate]:leading-normal',
    variants: {
        variant: {
            /**
             * `data-[state=open]` mirrors the hover fill on every variant so a
             * popover or menu trigger reads as hovered for as long as its surface
             * is open.
             */
            /**
             * Primary is raised: a rim darker than the fill, a soft light from the
             * top, and a short drop shadow. The light is a translucent image over
             * the fill, so hover still shows, and focus keeps the lift. Disabled
             * drops the brand fill for a flat secondary face with muted text, so the
             * label stays readable instead of fading the whole control.
             */
            primary:
                'bg-primary bg-[image:var(--surface-button-primary)] text-[var(--color-on-primary)] shadow-[inset_0_0_0_var(--border-size)_var(--color-primary-stroke),var(--elevation-button-primary)] hover:bg-[var(--color-primary-hover)] data-[state=open]:bg-[var(--color-primary-hover)] focus-visible:shadow-[var(--focus-ring),inset_0_0_0_var(--border-size)_var(--color-primary-stroke),var(--elevation-button-primary)] disabled:opacity-100 disabled:bg-secondary disabled:bg-none disabled:text-foreground-muted disabled:shadow-[inset_0_0_0_var(--border-size)_var(--color-border)]',
            secondary:
                'bg-secondary text-[var(--color-button-foreground)] hover:bg-[color-mix(in_srgb,var(--color-secondary)_92%,var(--color-foreground))] data-[state=open]:bg-[color-mix(in_srgb,var(--color-secondary)_92%,var(--color-foreground))]',
            ghost: 'bg-transparent text-[var(--color-button-foreground)] hover:bg-foreground/[0.08] data-[state=open]:bg-foreground/[0.08]',
            quiet: 'bg-transparent text-[var(--color-button-foreground)]',
            /**
             * Outline is a card face that darkens faintly toward the bottom, with a
             * hairline rim and a short drop shadow. Focus composes the ring on top
             * of the lift so the raised look survives focus.
             */
            outline:
                'bg-card bg-[image:var(--surface-button-outline)] text-[var(--color-button-foreground)] shadow-[var(--elevation-button-outline)] hover:bg-secondary data-[state=open]:bg-secondary focus-visible:shadow-[var(--focus-ring),var(--elevation-button-outline)]',
            /**
             * Destructive is raised like primary, on the error color darkened enough
             * to keep white text at 4.5:1 in both modes.
             */
            destructive:
                'bg-[color-mix(in_srgb,var(--color-error)_85%,black)] bg-[image:var(--surface-button-primary)] text-white shadow-[inset_0_0_0_var(--border-size)_color-mix(in_srgb,var(--color-error)_65%,black),var(--elevation-button-primary)] hover:bg-[color-mix(in_srgb,var(--color-error)_75%,black)] data-[state=open]:bg-[color-mix(in_srgb,var(--color-error)_75%,black)] focus-visible:shadow-[var(--focus-ring),inset_0_0_0_var(--border-size)_color-mix(in_srgb,var(--color-error)_65%,black),var(--elevation-button-primary)] disabled:opacity-100 disabled:bg-secondary disabled:bg-none disabled:text-foreground-muted disabled:shadow-[inset_0_0_0_var(--border-size)_var(--color-border)]',
            /**
             * A clickable Panel: the same interaction as `outline` wearing Panel's
             * concentric frame -- the semantic border outside and the inset surface
             * ring inside read as Panel's double edge.
             */
            panel: 'border-[length:var(--border-size)] border-border bg-card text-[var(--color-button-foreground)] shadow-[var(--elevation-1)] ring-1 ring-inset ring-[color-mix(in_oklab,var(--color-border)_50%,transparent)] hover:bg-secondary data-[state=open]:bg-secondary focus-visible:shadow-[var(--focus-ring),var(--elevation-1)]'
        },
        size: {
            sm: 'h-[calc(var(--size-button-sm,var(--size-control-sm))-var(--size-hairline))] px-[calc(var(--padding-button-x,calc(var(--spacing)*3+var(--size-hairline)))-var(--size-hairline)*3/4)]',
            md: 'h-[calc(var(--size-button-md,var(--size-control-md))-var(--size-hairline))]',
            lg: 'h-[calc(var(--size-button-lg,var(--size-control-lg))-var(--size-hairline))] px-[calc(var(--padding-button-x,calc(var(--spacing)*3+var(--size-hairline)))+var(--spacing)/2)]',
            icon: 'h-[var(--size-icon-md)] w-[var(--size-icon-md)] min-w-[var(--size-icon-md)] justify-center px-0'
        }
    },
    defaultVariants: {
        variant: 'primary',
        size: 'md'
    }
});
