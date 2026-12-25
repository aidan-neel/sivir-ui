<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import { getModalContext } from '../modal/context.svelte';
    import type { CommandHeaderProps } from '.';

    let { class: className, children, ...rest }: CommandHeaderProps = $props();
    const modal = getModalContext();

    modal.headerSlot = untrack(() => ({
        get children() {
            return children;
        },
        className: cn(
            className,
            'border-b-[length:var(--border-size)] border-border px-4.5 py-3 text-foreground-muted'
        ),
        rest
    }));
</script>
