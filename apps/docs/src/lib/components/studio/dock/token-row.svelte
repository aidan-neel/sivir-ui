<script lang="ts">
    import type { TokenRow } from '#lib/studio/token-rows.js';
    import { getTokenValues } from '#lib/studio/token-values.svelte.js';
    import { easingOptions, matchingEase, originOptions } from '#lib/studio-advanced-tokens.js';
    import DockColor from './dock-color.svelte';
    import DockRow from './dock-row.svelte';
    import DockSelect from './dock-select.svelte';
    import DockSlider from './dock-slider.svelte';
    import ShadowField from './shadow-field.svelte';

    let {
        row,
        label = row.definition.label,
        showName = false
    }: {
        row: TokenRow;
        label?: string;
        showName?: boolean;
    } = $props();

    const values = getTokenValues();

    const changed = $derived(values.changed(row));
    const slider = $derived(values.slider(row));
    const color = $derived(row.bucket === 'color' ? values.color(row.definition) : null);
    const translucent = $derived(
        row.bucket === 'color' && color !== null && values.hasAlpha(row.definition, color.alpha)
    );
    const shadow = $derived(
        row.bucket === 'detail' && row.definition.kind === 'shadow' ? row.definition : null
    );

    function reset() {
        values.reset(row);
    }
</script>

{#if shadow}
    <ShadowField
        {label}
        name={showName ? shadow.name : undefined}
        value={values.detail(shadow)}
        pinned={values.pinnedShadow(shadow.name) !== null}
        resolveVar={values.resolve}
        {changed}
        onReset={reset}
        onChange={(value) => {
            values.set(row, value);
        }}
    />
{:else}
    <DockRow {label} name={showName ? row.definition.name : undefined} {changed} onReset={reset}>
        {#if color}
            <DockColor
                {label}
                hex={color.hex}
                alpha={translucent ? color.alpha : undefined}
                onChange={(hex, alpha) => {
                    values.setColor(row, hex, alpha);
                }}
            />
        {:else if slider}
            <DockSlider
                {label}
                value={slider.value}
                min={slider.min}
                max={slider.max}
                step={slider.step}
                format={slider.format}
                onChange={slider.commit}
            />
        {:else if row.bucket === 'animation'}
            {@const ease = row.definition.kind === 'ease'}
            {@const raw = values.animation(row.definition)}
            <DockSelect
                {label}
                value={ease ? matchingEase(raw) : raw.replace(/\s+/g, ' ')}
                options={ease ? easingOptions : originOptions}
                onChange={(value) => {
                    values.set(row, value);
                }}
            />
        {/if}
    </DockRow>
{/if}
