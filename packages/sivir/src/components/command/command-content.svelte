<script lang="ts">
    import * as Modal from '@sivir-ui/svelte/components/modal';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { Snippet } from 'svelte';

    type Props = {
        children?: Snippet;
        class?: string;
        allowClickOutside?: boolean;
        label?: string;
    };

    const {
        children,
        class: className,
        allowClickOutside = true,
        label = 'Command palette',
        ...rest
    }: Props = $props();
</script>

<Modal.Content
    {allowClickOutside}
    size="xl"
    showClose={false}
    panelIdPrefix="command"
    data-ui="command-content"
    aria-label={label}
    aria-labelledby={undefined}
    aria-describedby={undefined}
    class={cn(
        className,
        // token-lint-disable-next-line no-literal-length: command palette overlay bounds
        '[--command-top:min(7.5rem,14vh)] top-[calc(var(--sivir-viewport-top)+var(--command-top))] flex max-h-[min(32rem,calc(var(--sivir-viewport-height)-var(--command-top)-var(--overlay-gutter)))] min-h-20 w-[calc(100%-var(--overlay-gutter))] max-w-[41.25rem] translate-y-0 flex-col overflow-hidden rounded-[var(--radius-xl)]'
    )}
    surfaceClass="min-h-0 flex-1 gap-0 overflow-hidden p-0"
    {...rest}
>
    {@render children?.()}
</Modal.Content>
