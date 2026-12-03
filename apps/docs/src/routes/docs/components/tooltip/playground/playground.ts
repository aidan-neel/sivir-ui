import type { TooltipPlacement } from '@sivir-ui/svelte/components/tooltip';

export type TooltipDelay = '0' | '125' | '300' | '700';

export type TooltipSettings = {
    placement: TooltipPlacement;
    delay: TooltipDelay;
    showOnClick: boolean;
    shortcut: boolean;
};

export const tooltipDefaults: TooltipSettings = {
    placement: 'top',
    delay: '300',
    showOnClick: false,
    shortcut: true
};

function attributes(props: string[]) {
    if (props.length === 0) {
        return '';
    }
    return ` ${props.join(' ')}`;
}

function rootProps(settings: TooltipSettings) {
    const props: string[] = [];

    if (settings.placement !== 'top') {
        props.push(`placement="${settings.placement}"`);
    }
    if (settings.delay !== '125') {
        props.push(`delay={${settings.delay}}`);
    }
    return attributes(props);
}

function triggerProps(settings: TooltipSettings) {
    if (!settings.showOnClick) {
        return '';
    }
    return ' showOnClick';
}

function content(settings: TooltipSettings) {
    if (!settings.shortcut) {
        return '<Tooltip.Content>{tool.label}</Tooltip.Content>';
    }
    return `<Tooltip.Content>
                    <div class="flex items-center gap-2">
                        <span>{tool.label}</span>
                        <Shortcut shortcut={tool.shortcut} />
                    </div>
                </Tooltip.Content>`;
}

export function tooltipCode(settings: TooltipSettings) {
    const shortcutImport = settings.shortcut
        ? "\n    import Shortcut from '@sivir-ui/svelte/components/shortcut';"
        : '';

    return `<script lang="ts">
    import FrameIcon from '@hugeicons/core-free-icons/FrameIcon';
    import MessageCircleIcon from '@hugeicons/core-free-icons/MessageCircleIcon';
    import Cursor01Icon from '@hugeicons/core-free-icons/Cursor01Icon';
    import PenTool03Icon from '@hugeicons/core-free-icons/PenTool03Icon';
    import SquareIcon from '@hugeicons/core-free-icons/SquareIcon';
    import TypeIcon from '@hugeicons/core-free-icons/TypeIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';${shortcutImport}
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';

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
            <Tooltip.Root${rootProps(settings)}>
                <Tooltip.Trigger${triggerProps(settings)}>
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
                ${content(settings)}
            </Tooltip.Root>
        {/each}
    </div>
</div>
`;
}

export function changedTooltipProps(settings: TooltipSettings) {
    const keys = Object.keys(tooltipDefaults) as (keyof TooltipSettings)[];

    return keys.filter((key) => {
        return settings[key] !== tooltipDefaults[key];
    }).length;
}
