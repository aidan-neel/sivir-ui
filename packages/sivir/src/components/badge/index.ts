import type { IconData } from '@sivir-ui/svelte/components/icon';
import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
import Badge from './badge.svelte';

export type BadgeVariant =
    | 'primary'
    | 'secondary'
    | 'ghost'
    | 'outline'
    | 'destructive'
    | 'info'
    | 'success'
    | 'warning'
    | 'error';

export type BadgeProps = {
    variant?: BadgeVariant;
    href?: string;
    /** Hugeicons data drawn before the label, such as `@hugeicons/core-free-icons/Tag01Icon`. */
    icon?: IconData;
    iconSize?: number | string;
    dot?: boolean;
    children?: Snippet;
} & DefaultProps &
    Partial<HTMLAnchorAttributes & HTMLAttributes<HTMLDivElement>>;

export { Badge };
export default Badge;
