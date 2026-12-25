<script lang="ts">
    import { getDock } from '#lib/studio/dock-state.svelte.js';
    import { getStudio } from '#lib/studio/studio-state.svelte.js';
    import type { FoundationPalette } from '#lib/studio/theme-draft.js';
    import { statusColorRows } from '#lib/studio/token-rows.js';
    import { getTokenValues } from '#lib/studio/token-values.svelte.js';
    import DockIcon from './dock-icon.svelte';
    import DockPicker from './dock-picker.svelte';
    import DockReset from './dock-reset.svelte';
    import DockSwatch from './dock-swatch.svelte';

    type ColorField = {
        id: string;
        label: string;
        hex: string;
        changed: boolean;
        set: (hex: string) => void;
        reset: () => void;
    };

    const studio = getStudio();
    const values = getTokenValues();
    const dock = getDock();

    const foundationLabels: [keyof FoundationPalette, string][] = [
        ['onPrimary', 'On brand'],
        ['background', 'Background'],
        ['base', 'Base'],
        ['secondary', 'Secondary'],
        ['border', 'Border'],
        ['foreground', 'Text'],
        ['foregroundMuted', 'Muted text']
    ];

    let selected = $state('brand');

    const brandField = $derived.by((): ColorField => {
        const hex = studio.draft.brandColors[studio.mode];
        const base = studio.baseDraft.brandColors[studio.mode];

        return {
            id: 'brand',
            label: 'Brand',
            hex,
            changed: hex !== base,
            set: (next) => {
                studio.setBrand(next);
            },
            reset: () => {
                studio.setBrand(base);
            }
        };
    });
    const foundationFields = $derived(
        foundationLabels.map(([key, label]): ColorField => {
            const hex = studio.draft.foundationColors[studio.mode][key];
            const base = studio.baseDraft.foundationColors[studio.mode][key];

            return {
                id: key,
                label,
                hex,
                changed: hex !== base,
                set: (next) => {
                    studio.setFoundation(key, next);
                },
                reset: () => {
                    studio.setFoundation(key, base);
                }
            };
        })
    );
    const statusFields = $derived(
        statusColorRows.flatMap(({ row, label }): ColorField[] => {
            if (row.bucket !== 'color') {
                return [];
            }

            const color = values.color(row.definition);

            return [
                {
                    id: row.definition.name,
                    label,
                    hex: color.hex,
                    changed: values.changed(row),
                    set: (next) => {
                        values.setColor(row, next, color.alpha);
                    },
                    reset: () => {
                        values.reset(row);
                    }
                }
            ];
        })
    );
    const fields = $derived([brandField, ...foundationFields, ...statusFields]);
    const active = $derived(fields.find((field) => field.id === selected) ?? brandField);
</script>

<div class="grid gap-5 sm:grid-cols-[248px_minmax(0,1fr)]">
    <DockPicker label={active.label} hex={active.hex} onChange={active.set} />

    <div class="grid grid-cols-2 content-start gap-x-2 gap-y-0.5">
        {#each fields as field (field.id)}
            {@const current = field.id === active.id}
            <div class="relative">
                <button
                    type="button"
                    aria-pressed={current}
                    class={[
                        'flex h-[38px] w-full cursor-[var(--ui-cursor-interactive)] items-center gap-2.5 rounded-[10px] px-2.5 text-left font-medium transition-colors duration-100 focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none',
                        current
                            ? 'bg-foreground/[0.08] text-foreground'
                            : 'text-foreground/75 hover:bg-foreground/[0.045] hover:text-foreground'
                    ]}
                    onclick={() => {
                        selected = field.id;
                    }}
                >
                    <DockSwatch color={field.hex} />
                    {field.label}
                </button>
                {#if field.changed}
                    <span class="absolute inset-y-0 right-1.5 flex items-center">
                        <DockReset label={field.label} onclick={field.reset} />
                    </span>
                {/if}
            </div>
        {/each}
        <button
            type="button"
            class="flex h-[38px] cursor-[var(--ui-cursor-interactive)] items-center gap-2.5 rounded-[10px] px-2.5 text-left font-medium text-foreground/75 transition-colors duration-100 hover:bg-foreground/[0.045] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
            onclick={() => {
                dock.openTokens('color');
            }}
        >
            <span class="grid size-5 place-items-center">
                <DockIcon name="tokens" />
            </span>
            All colors
        </button>
    </div>
</div>
