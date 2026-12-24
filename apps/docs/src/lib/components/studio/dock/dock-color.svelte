<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { CHROME_SCOPE } from '#lib/studio/chrome-theme.js';
    import { formatCssColor } from '#lib/studio-advanced-tokens.js';
    import DockPicker from './dock-picker.svelte';
    import DockSwatch from './dock-swatch.svelte';

    let {
        label,
        hex,
        alpha,
        onChange
    }: {
        label: string;
        hex: string;
        /** Set for colors that are translucent by design. */
        alpha?: number;
        onChange: (hex: string, alpha: number) => void;
    } = $props();

    const text = $derived(hex.slice(1).toUpperCase());
</script>

<Popover.Root placement="top-end" inert={false}>
    <Popover.Trigger
        unstyled
        aria-label={`${label}, #${text}`}
        class="flex h-8 cursor-[var(--ui-cursor-interactive)] items-center gap-2 justify-self-end rounded-[10px] px-2 tabular-nums transition-colors duration-100 hover:bg-foreground/[0.05] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none aria-expanded:bg-foreground/[0.08]"
    >
        {#if alpha !== undefined}
            <span class="text-foreground-muted">{Math.round(alpha * 100)}%</span>
        {/if}
        {text}
        <DockSwatch color={formatCssColor(hex, alpha ?? 1)} />
    </Popover.Trigger>
    <Popover.Content aria-label={label} lockScroll={false} class={`${CHROME_SCOPE} w-[17rem]`}>
        <DockPicker {label} {hex} {alpha} {onChange} />
    </Popover.Content>
</Popover.Root>
