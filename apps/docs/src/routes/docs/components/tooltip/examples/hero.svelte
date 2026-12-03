<script lang="ts">
    import Cursor01Icon from '@hugeicons/core-free-icons/Cursor01Icon';
    import FrameIcon from '@hugeicons/core-free-icons/FrameIcon';
    import MessageCircleIcon from '@hugeicons/core-free-icons/MessageCircleIcon';
    import PenTool03Icon from '@hugeicons/core-free-icons/PenTool03Icon';
    import SquareIcon from '@hugeicons/core-free-icons/SquareIcon';
    import TypeIcon from '@hugeicons/core-free-icons/TypeIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';
    import type { TooltipSettings } from '../playground/playground';

    let { placement, delay, showOnClick, shortcut }: TooltipSettings = $props();

    let activeTool = $state<string>('move');

    const tools = [
        { id: 'move', label: 'Move', shortcut: 'V', icon: Cursor01Icon },
        { id: 'frame', label: 'Frame', shortcut: 'F', icon: FrameIcon },
        { id: 'rectangle', label: 'Rectangle', shortcut: 'R', icon: SquareIcon },
        { id: 'pen', label: 'Pen', shortcut: 'P', icon: PenTool03Icon },
        { id: 'text', label: 'Text', shortcut: 'T', icon: TypeIcon },
        { id: 'comment', label: 'Comment', shortcut: 'C', icon: MessageCircleIcon }
    ];
</script>

<div class="flex items-center justify-center p-10">
    <div class="flex gap-1 rounded-[var(--radius-lg)] border border-border bg-card p-1">
        {#each tools as tool (tool.id)}
            <Tooltip.Root {placement} delay={Number(delay)}>
                <Tooltip.Trigger {showOnClick}>
                    <button
                        type="button"
                        class="inline-flex size-8 items-center justify-center rounded-[var(--radius-md)] transition-colors"
                        class:bg-secondary={activeTool === tool.id}
                        class:text-foreground={activeTool === tool.id}
                        class:text-foreground-muted={activeTool !== tool.id}
                        class:hover:bg-secondary={activeTool !== tool.id}
                        class:hover:text-foreground={activeTool !== tool.id}
                        onclick={() => {
                            activeTool = tool.id;
                        }}
                        aria-label={tool.label}
                    >
                        <Icon icon={tool.icon} size={16} />
                    </button>
                </Tooltip.Trigger>
                {#if shortcut}
                    <Tooltip.Content>
                        <div class="flex items-center gap-2">
                            <span>{tool.label}</span>
                            <Shortcut shortcut={tool.shortcut} />
                        </div>
                    </Tooltip.Content>
                {:else}
                    <Tooltip.Content>{tool.label}</Tooltip.Content>
                {/if}
            </Tooltip.Root>
        {/each}
    </div>
</div>
