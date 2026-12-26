<script lang="ts">
    import { Slider } from '@sivir-ui/svelte/components/slider';
    import { themedSlide } from '@sivir-ui/svelte/transition';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorEffortProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let { label = 'Effort', class: className, ...rest }: ModelSelectorEffortProps = $props();

    const context = getModelSelectorContext();
    const efforts = $derived(context.active?.efforts ?? []);
    const index = $derived.by(() => {
        const current = context.effortFor(context.active)?.value;

        return efforts.findIndex((effort) => {
            return effort.value === current;
        });
    });

    function changeEffort(next: number) {
        if (context.active && efforts[next]) {
            context.setEffort(context.active, efforts[next].value);
        }
    }
</script>

{#if efforts.length > 1}
    <div
        {...rest}
        transition:themedSlide={{ durationVar: '--motion-duration-panel-out' }}
        data-ui="model-selector-effort"
        class={cn(className, '**:data-[ui=slider-value]:font-sans')}
    >
        <Slider
            {label}
            min={0}
            max={efforts.length - 1}
            value={index}
            disabled={context.active?.disabled}
            format={(level) => efforts[level]?.label ?? ''}
            onValueChange={changeEffort}
        />
    </div>
{/if}
