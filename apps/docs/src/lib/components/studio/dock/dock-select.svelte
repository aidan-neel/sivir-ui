<script lang="ts">
    import * as Select from '@sivir-ui/svelte/components/select';
    import { CHROME_SCOPE } from '#lib/studio/chrome-theme.js';

    let {
        label,
        value,
        options,
        onChange
    }: {
        label: string;
        value: string;
        options: readonly {
            value: string;
            label: string;
        }[];
        onChange: (value: string) => void;
    } = $props();

    const current = $derived(options.find((option) => option.value === value));
</script>

<Select.Root {value} onValueChange={onChange}>
    <Select.Trigger
        variant="ghost"
        aria-label={`${label}, ${current?.label ?? 'Custom'}`}
        class="h-8 w-full min-w-0 justify-between rounded-[10px] bg-foreground/[0.05] ps-2.5 pe-2 font-normal hover:bg-foreground/[0.08]"
    >
        <span class="truncate">{current?.label ?? 'Custom'}</span>
    </Select.Trigger>
    <Select.Content class={`${CHROME_SCOPE} min-w-[max(10rem,var(--popover-trigger-width))]`}>
        {#each options as option (option.value)}
            <Select.Item value={option.value} label={option.label}>{option.label}</Select.Item>
        {/each}
        {#if !current}
            <Select.Item {value} label="Custom">Custom</Select.Item>
        {/if}
    </Select.Content>
</Select.Root>
