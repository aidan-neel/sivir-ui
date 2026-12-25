<script lang="ts">
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';
    import type { Snippet } from 'svelte';
    import { CHROME_SCOPE } from '#lib/studio/chrome-theme.js';

    let {
        text,
        shortcut,
        children
    }: {
        text: string;
        shortcut?: string;
        children: Snippet;
    } = $props();
</script>

<Tooltip.Root placement="top" delay={300}>
    <Tooltip.Trigger>{@render children()}</Tooltip.Trigger>
    <Tooltip.Content class={CHROME_SCOPE}>
        {text}
        {#if shortcut}
            <Shortcut {shortcut} />
        {/if}
    </Tooltip.Content>
</Tooltip.Root>
