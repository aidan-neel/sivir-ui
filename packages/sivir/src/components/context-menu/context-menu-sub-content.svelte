<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { ScrollArea } from '@sivir-ui/svelte/components/scroll-area';
    import { cn, travelingHighlight } from '@sivir-ui/svelte/utils';
    import type { ContextMenuSubContentProps } from '.';

    let { class: className, children, ...rest }: ContextMenuSubContentProps = $props();
</script>

<Popover.Content
    {...rest}
    role="menu"
    tabindex={-1}
    portal={false}
    data-ui="context-submenu-content"
    class={cn(className, 'sivir-menu-panel [--sivir-popover-max-height:calc(var(--spacing)*84)] min-w-44')}
    surfaceClass="flex min-h-0 flex-col overflow-hidden p-0"
>
    <div use:travelingHighlight class="flex min-h-0 min-w-0 flex-1 flex-col">
        <ScrollArea class="min-h-0 min-w-0 flex-1">
            <div class="flex flex-col gap-0 p-1">{@render children?.()}</div>
        </ScrollArea>
    </div>
</Popover.Content>
