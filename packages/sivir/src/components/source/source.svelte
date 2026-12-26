<script lang="ts">
    import * as HoverCard from '@sivir-ui/svelte/components/hover-card';
    import type { SourceRootProps } from '.';
    import { SourceState, setSourceContext } from './context.svelte';
    import SourceLink from './source-link.svelte';

    let {
        open = $bindable(false),
        openDelay = 150,
        closeDelay = 150,
        children,
        ...rest
    }: SourceRootProps = $props();

    setSourceContext(new SourceState());
</script>

<HoverCard.Root bind:open {openDelay} {closeDelay}>
    <SourceLink {...rest}>{@render children?.()}</SourceLink>
</HoverCard.Root>
