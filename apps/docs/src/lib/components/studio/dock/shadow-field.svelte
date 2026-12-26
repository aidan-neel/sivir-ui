<script lang="ts">
    import { Toggle } from '@sivir-ui/svelte/components/toggle';
    import { formatCssColor, parseCssColor, parsePxLength } from '#lib/studio-advanced-tokens.js';
    import { defaultShadowLayer, parseShadow, type ShadowLayer, serializeShadow } from '../shadow';
    import DockColor from './dock-color.svelte';
    import DockIcon from './dock-icon.svelte';
    import DockRow from './dock-row.svelte';
    import DockSlider from './dock-slider.svelte';

    type LengthKey = 'x' | 'y' | 'blur' | 'spread';

    type LengthControl = {
        key: LengthKey;
        label: string;
        min: number;
        max: number;
    };

    let {
        label,
        name,
        value,
        pinned,
        changed,
        resolveVar,
        onReset,
        onChange
    }: {
        label: string;
        name?: string;
        value: string;
        /** Whether a switch in Shape turned this shadow off. */
        pinned: boolean;
        changed: boolean;
        resolveVar: (name: string) => string;
        onReset: () => void;
        onChange: (value: string) => void;
    } = $props();

    const buttonClass =
        'flex h-8 cursor-[var(--ui-cursor-interactive)] items-center gap-1.5 rounded-[10px] px-2.5 text-foreground-muted transition-colors duration-100 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none';
    const editorId = $props.id();

    const lengthControls: LengthControl[] = [
        {
            key: 'x',
            label: 'X',
            min: -32,
            max: 32
        },
        {
            key: 'y',
            label: 'Y',
            min: -32,
            max: 48
        },
        {
            key: 'blur',
            label: 'Blur',
            min: 0,
            max: 80
        },
        {
            key: 'spread',
            label: 'Spread',
            min: -32,
            max: 32
        }
    ];

    let open = $state(false);
    let editingCss = $state(false);

    function resolveLength(token: string) {
        const isVar = /^var\(/i.test(token);
        const isCalc = /^calc\(/i.test(token);

        if (!isVar && !isCalc) {
            return null;
        }

        if (isVar) {
            const name = token.match(/^var\(\s*(--[\w-]+)/i)?.[1];
            const resolved = name ? resolveVar(name).trim() : '';

            if (!/^-?[\d.]/.test(resolved)) {
                return null;
            }
        }

        return parsePxLength(token, resolveVar);
    }

    const layers = $derived(parseShadow(value, resolveLength));
    const showCss = $derived(editingCss || layers === null);
    const summary = $derived.by(() => {
        if (pinned) {
            return 'Off in Shape';
        }

        if (layers === null) {
            return 'Custom';
        }

        if (layers.length === 0) {
            return 'None';
        }

        return layers.length === 1 ? '1 layer' : `${layers.length} layers`;
    });

    function formatPx(next: number) {
        return `${next}px`;
    }

    function commit(next: ShadowLayer[]) {
        onChange(serializeShadow(next));
    }

    function updateLayer(index: number, patch: Partial<ShadowLayer>) {
        if (!layers) {
            return;
        }

        const next = layers.map((layer, layerIndex) => {
            if (layerIndex !== index) {
                return layer;
            }

            return {
                ...layer,
                ...patch
            };
        });

        commit(next);
    }

    function updateLength(index: number, key: LengthKey, next: number) {
        const patch: Partial<ShadowLayer> = {};

        patch[key] = next;
        updateLayer(index, patch);
    }

    function removeLayer(index: number) {
        if (!layers) {
            return;
        }

        commit(layers.filter((_, layerIndex) => layerIndex !== index));
    }

    function addLayer() {
        if (!layers) {
            return;
        }

        commit([...layers, defaultShadowLayer]);
    }

    function layerColor(layer: ShadowLayer) {
        const parsed = parseCssColor(layer.color, resolveVar);

        if (parsed) {
            return parsed;
        }

        return {
            hex: '#000000',
            alpha: 1
        };
    }

    function commitCss(event: Event & { currentTarget: HTMLInputElement }) {
        const next = event.currentTarget.value.replace(/\s+/g, ' ').trim();

        onChange(next || 'none');
    }
</script>

<div class="flex min-w-0 flex-col">
    <DockRow {label} {name} changed={changed && !pinned} {onReset}>
        <button
            type="button"
            disabled={pinned}
            aria-label={`${label}, ${summary}`}
            aria-expanded={open && !pinned}
            aria-controls={editorId}
            class={[buttonClass, 'justify-self-end disabled:pointer-events-none']}
            onclick={() => {
                open = !open;
            }}
        >
            {summary}
            {#if !pinned}
                <DockIcon
                    name="caret"
                    size={12}
                    class={[
                        'transition-transform duration-150 motion-reduce:transition-none',
                        open && 'rotate-180'
                    ]}
                />
            {/if}
        </button>
    </DockRow>

    {#if open && !pinned}
        <div
            id={editorId}
            role="group"
            aria-label={label}
            class="mb-2 flex flex-col gap-1 rounded-xl bg-foreground/[0.035] p-2 ps-3"
        >
            {#if layers && !editingCss}
                {#each layers as layer, index (index)}
                    {@const color = layerColor(layer)}
                    {@const layerName = `Layer ${index + 1}`}
                    <div role="group" aria-label={layerName} class="flex flex-col pb-2">
                        <div class="flex h-9 items-center justify-between gap-2">
                            <span class="font-medium">{layerName}</span>
                            <div class="flex items-center gap-1">
                                <Toggle
                                    size="sm"
                                    pressed={layer.inset}
                                    onPressedChange={(inset) => {
                                        updateLayer(index, { inset });
                                    }}
                                    class="h-8 rounded-[10px] px-2.5"
                                >
                                    Inset
                                </Toggle>
                                <button
                                    type="button"
                                    aria-label={`Remove ${layerName.toLowerCase()}`}
                                    class={buttonClass}
                                    onclick={() => {
                                        removeLayer(index);
                                    }}
                                >
                                    <DockIcon name="close" size={13} />
                                </button>
                            </div>
                        </div>
                        {#each lengthControls as control (control.key)}
                            {@const current = layer[control.key]}
                            <DockRow label={control.label}>
                                <DockSlider
                                    label={`${layerName} ${control.label}`}
                                    value={current}
                                    min={Math.min(control.min, Math.floor(current))}
                                    max={Math.max(control.max, Math.ceil(current))}
                                    step={1}
                                    format={formatPx}
                                    onChange={(next) => {
                                        updateLength(index, control.key, next);
                                    }}
                                />
                            </DockRow>
                        {/each}
                        <DockRow label="Color">
                            <DockColor
                                label={`${layerName} color`}
                                hex={color.hex}
                                alpha={color.alpha}
                                onChange={(hex, alpha) => {
                                    updateLayer(index, {
                                        color: formatCssColor(hex, alpha)
                                    });
                                }}
                            />
                        </DockRow>
                    </div>
                {/each}
            {/if}

            {#if showCss}
                <input
                    type="text"
                    {value}
                    aria-label={`${label} CSS`}
                    spellcheck="false"
                    class="h-9 w-full rounded-[10px] bg-background px-3 font-mono text-xs shadow-[inset_0_0_0_1px_var(--color-border)] focus:shadow-[var(--focus-ring)] focus:outline-none"
                    onchange={commitCss}
                />
            {/if}

            <div class="-ms-1.5 flex items-center gap-1">
                {#if layers && !editingCss}
                    <button type="button" class={buttonClass} onclick={addLayer}>Add layer</button>
                {/if}
                {#if layers}
                    <button
                        type="button"
                        class={buttonClass}
                        aria-pressed={editingCss}
                        onclick={() => {
                            editingCss = !editingCss;
                        }}
                    >
                        {editingCss ? 'Edit layers' : 'Edit CSS'}
                    </button>
                {/if}
            </div>
        </div>
    {/if}
</div>
