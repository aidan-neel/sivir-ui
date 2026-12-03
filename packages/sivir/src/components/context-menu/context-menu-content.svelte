<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { ScrollArea } from '@sivir-ui/svelte/components/scroll-area';
    import { cn, travelingHighlight } from '@sivir-ui/svelte/utils';
    import type { ContextMenuContentProps } from '.';
    import { getContextMenuContext } from './context.svelte';

    const { state: contextMenuState } = getContextMenuContext();

    let { class: className, children, ...rest }: ContextMenuContentProps = $props();
</script>

<Popover.Content
    role="menu"
    tabindex={-1}
    data-ui="context-menu-content"
    refElement={contextMenuState.virtualElement}
    focusTrap={false}
    {...rest}
    class={cn(className, 'sivir-menu-panel [--sivir-popover-max-height:calc(var(--spacing)*84)]')}
    surfaceClass="flex min-h-0 flex-col overflow-hidden p-0"
>
    <div use:travelingHighlight class="flex min-h-0 min-w-0 flex-1 flex-col">
        <ScrollArea class="min-h-0 min-w-0 flex-1">
            <div class="flex flex-col gap-0 p-1">{@render children?.()}</div>
        </ScrollArea>
    </div>
</Popover.Content>
