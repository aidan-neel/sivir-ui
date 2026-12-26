<script lang="ts">
    import { getStudio } from '#lib/studio/studio-state.svelte.js';
    import type { StudioChrome } from '#lib/studio/theme-draft.js';
    import { shapeRows } from '#lib/studio/token-rows.js';
    import { getTokenValues } from '#lib/studio/token-values.svelte.js';
    import { formatPx } from '#lib/studio-advanced-tokens.js';
    import CornerCanvas from './corner-canvas.svelte';
    import DockRow from './dock-row.svelte';
    import DockSlider from './dock-slider.svelte';
    import DockSwitch from './dock-switch.svelte';
    import TokenRow from './token-row.svelte';

    const MAX_RADIUS = 24;

    const studio = getStudio();
    const values = getTokenValues();

    const switches: {
        key: keyof Pick<
            StudioChrome,
            'surfaceShadows' | 'controlShadows' | 'dialogShadows' | 'primaryStroke'
        >;
        label: string;
    }[] = [
        {
            key: 'surfaceShadows',
            label: 'Card shadows'
        },
        {
            key: 'controlShadows',
            label: 'Control shadows'
        },
        {
            key: 'dialogShadows',
            label: 'Dialog shadows'
        },
        {
            key: 'primaryStroke',
            label: 'Primary stroke'
        }
    ];

    const chrome = $derived(studio.draft.chrome);
    const baseChrome = $derived(studio.baseDraft.chrome);

    function setRadius(radius: number) {
        values.setRadius(radius);
    }
</script>

<div class="flex flex-col gap-3">
    <div class="grid items-center gap-x-6 gap-y-3 sm:grid-cols-[220px_minmax(0,1fr)]">
        <CornerCanvas
            radius={values.radius}
            max={MAX_RADIUS}
            color={studio.draft.brandColors[studio.mode]}
            onChange={setRadius}
        />
        <div class="flex flex-col">
            <DockRow
                label="Radius"
                changed={values.radiusChanged}
                onReset={() => {
                    values.resetRadius();
                }}
            >
                <DockSlider
                    label="Radius"
                    value={values.radius}
                    min={0}
                    max={MAX_RADIUS}
                    step={1}
                    format={formatPx}
                    onChange={setRadius}
                />
            </DockRow>
            {#each shapeRows as { row, label } (row.definition.name)}
                <TokenRow {row} {label} />
            {/each}
            <DockRow
                label="Menu distance"
                changed={chrome.triggerDistance !== baseChrome.triggerDistance}
                onReset={() => {
                    studio.setChrome({ triggerDistance: baseChrome.triggerDistance });
                }}
            >
                <DockSlider
                    label="Menu distance"
                    value={chrome.triggerDistance}
                    min={0}
                    max={16}
                    step={1}
                    format={formatPx}
                    onChange={(triggerDistance) => {
                        studio.setChrome({ triggerDistance });
                    }}
                />
            </DockRow>
        </div>
    </div>
    <div class="grid gap-x-6 sm:grid-cols-2">
        {#each switches as { key, label } (key)}
            <DockRow
                {label}
                changed={chrome[key] !== baseChrome[key]}
                onReset={() => {
                    studio.setChrome({ [key]: baseChrome[key] });
                }}
            >
                <DockSwitch
                    {label}
                    checked={chrome[key]}
                    onChange={(checked) => {
                        studio.setChrome({ [key]: checked });
                    }}
                />
            </DockRow>
        {/each}
    </div>
</div>
