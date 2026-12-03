<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { ScrollArea } from '@sivir-ui/svelte/components/scroll-area';
    import { cn, dynamicWidth, travelingHighlight } from '@sivir-ui/svelte/utils';
    import type { Snippet } from 'svelte';

    type Props = {
        children: Snippet;
        class?: string;
        dynamic?: boolean;
    };

    let props: Props = $props();
</script>

<Popover.Content
    role="menu"
    tabindex={-1}
    data-ui="dropdown-submenu-content"
    class={cn(props.class, 'sivir-menu-panel [--sivir-popover-max-height:calc(var(--spacing)*84)]')}
    surfaceClass="flex min-h-0 flex-col overflow-hidden p-0"
>
    <div
        use:travelingHighlight
        use:dynamicWidth={{ enabled: props.dynamic ?? false }}
        class="flex min-h-0 min-w-0 flex-1 flex-col"
    >
        <ScrollArea class="min-h-0 min-w-0 flex-1">
            <div class="flex flex-col gap-0 p-1">{@render props.children?.()}</div>
        </ScrollArea>
    </div>
</Popover.Content>
