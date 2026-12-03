<script lang="ts">
    import XIcon from '@hugeicons/core-free-icons/XIcon';
    import Button from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { SheetHeaderProps } from '.';
    import { getSheetContext } from './context.svelte';

    let { class: className, children, ...rest }: SheetHeaderProps = $props();

    const { state: sheetState } = getSheetContext();
</script>

<div
    {...rest}
    data-ui="sheet-header"
    data-orientation="vertical"
    class={cn(className, 'flex flex-col gap-1.5')}
>
    {@render children?.()}
    <Button
        onclick={() => {
            sheetState.open = false;
        }}
        class="absolute top-1.5 right-1.5 size-[var(--size-touch)] text-foreground-muted md:top-3 md:right-3 md:size-8"
        variant="ghost"
        aria-label="Close"
    >
        <Icon icon={XIcon} />
    </Button>
</div>
