<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import { getModalContext } from '../modal/context.svelte';
    import type { CommandFooterProps } from '.';

    let { class: className, children, ...rest }: CommandFooterProps = $props();
    const modal = getModalContext();

    modal.footerSlot = untrack(() => ({
        get children() {
            return children;
        },
        className: cn(
            className,
            'gap-4 border-t-[length:var(--border-size)] border-border px-4.5 py-2.5 text-[length:var(--font-size-meta)] text-foreground-muted [&_kbd]:border-transparent [&_kbd]:bg-[color-mix(in_oklab,var(--color-foreground)_7%,transparent)]'
        ),
        rest
    }));
</script>
