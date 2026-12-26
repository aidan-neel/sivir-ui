<script lang="ts">
    import type { MotionKind } from '#lib/studio/motion-preview.js';
    import { getStudio } from '#lib/studio/studio-state.svelte.js';
    import type { StudioChrome } from '#lib/studio/theme-draft.js';
    import {
        controlMotionRows,
        type LabeledRow,
        menuMotionRows,
        modalMotionRows,
        tokenRow
    } from '#lib/studio/token-rows.js';
    import { getTokenValues } from '#lib/studio/token-values.svelte.js';
    import DockRow from './dock-row.svelte';
    import DockSegments from './dock-segments.svelte';
    import DockSelect from './dock-select.svelte';
    import DockSwitch from './dock-switch.svelte';
    import MotionStage from './motion-stage.svelte';
    import TokenRow from './token-row.svelte';

    const studio = getStudio();
    const values = getTokenValues();

    const kinds: { value: MotionKind; label: string }[] = [
        {
            value: 'menu',
            label: 'Menus'
        },
        {
            value: 'modal',
            label: 'Modals'
        },
        {
            value: 'controls',
            label: 'Controls'
        }
    ];
    const rowsByKind: Record<MotionKind, LabeledRow[]> = {
        menu: menuMotionRows,
        modal: modalMotionRows,
        controls: controlMotionRows
    };
    const cursors: { value: StudioChrome['interactiveCursor']; label: string }[] = [
        {
            value: 'default',
            label: 'Arrow'
        },
        {
            value: 'pointer',
            label: 'Hand'
        }
    ];
    const switches: {
        key: keyof Pick<StudioChrome, 'travelingHighlight' | 'fancySwap'>;
        label: string;
    }[] = [
        {
            key: 'travelingHighlight',
            label: 'Sliding highlight'
        },
        {
            key: 'fancySwap',
            label: 'Animated text'
        }
    ];
    const stretchRow = tokenRow('--motion-slider-stretch');

    let kind = $state<MotionKind>('menu');

    const chrome = $derived(studio.draft.chrome);
    const baseChrome = $derived(studio.baseDraft.chrome);
</script>

<div class="flex flex-col gap-3">
    <DockSegments
        label="Motion for"
        value={kind}
        options={kinds}
        class="self-start"
        onChange={(next) => {
            kind = next;
        }}
    />
    <div class="grid items-start gap-x-6 gap-y-3 sm:grid-cols-[220px_minmax(0,1fr)]">
        <MotionStage {kind} />
        <div class="flex flex-col">
            {#each rowsByKind[kind] as { row, label } (row.definition.name)}
                <TokenRow {row} {label} />
            {/each}
            {#if kind === 'controls'}
                <DockRow
                    label="Hover cursor"
                    changed={chrome.interactiveCursor !== baseChrome.interactiveCursor}
                    onReset={() => {
                        studio.setChrome({ interactiveCursor: baseChrome.interactiveCursor });
                    }}
                >
                    <DockSelect
                        label="Hover cursor"
                        value={chrome.interactiveCursor}
                        options={cursors}
                        onChange={(value) => {
                            studio.setChrome({
                                interactiveCursor: value === 'pointer' ? 'pointer' : 'default'
                            });
                        }}
                    />
                </DockRow>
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
                <DockRow
                    label="Slider stretch"
                    changed={values.changed(stretchRow)}
                    onReset={() => {
                        values.reset(stretchRow);
                    }}
                >
                    <DockSwitch
                        label="Slider stretch"
                        checked={values.sliderStretch}
                        onChange={(checked) => {
                            values.setSliderStretch(checked);
                        }}
                    />
                </DockRow>
            {/if}
        </div>
    </div>
</div>
