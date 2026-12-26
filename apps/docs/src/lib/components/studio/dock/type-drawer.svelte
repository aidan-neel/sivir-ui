<script lang="ts">
    import type { ThemeFontWeight } from '@sivir-ui/svelte/themes/theme';
    import { type FontRole, fontRoles } from '#lib/studio/studio-fonts.js';
    import { getStudio } from '#lib/studio/studio-state.svelte.js';
    import { HEADER_SIZE_RANGE, type RoleWeights } from '#lib/studio/theme-draft.js';
    import { type TokenRow, textSizeRows } from '#lib/studio/token-rows.js';
    import { getTokenValues, type TokenSlider } from '#lib/studio/token-values.svelte.js';
    import { formatPx } from '#lib/studio-advanced-tokens.js';
    import DockRow from './dock-row.svelte';
    import DockSegments from './dock-segments.svelte';
    import DockSelect from './dock-select.svelte';
    import DockSlider from './dock-slider.svelte';
    import FontTiles from './font-tiles.svelte';

    type TextStyle = {
        label: string;
        size: TokenSlider | null;
        weight: ThemeFontWeight;
        changed: boolean;
        setWeight: (weight: ThemeFontWeight) => void;
        reset: () => void;
    };

    const studio = getStudio();
    const values = getTokenValues();

    const roles: { value: FontRole; label: string }[] = [
        {
            value: 'body',
            label: fontRoles.body.label
        },
        {
            value: 'header',
            label: fontRoles.header.label
        },
        {
            value: 'mono',
            label: fontRoles.mono.label
        }
    ];
    const weights: { value: ThemeFontWeight; label: string }[] = [
        {
            value: '400',
            label: 'Regular'
        },
        {
            value: '500',
            label: 'Medium'
        },
        {
            value: '600',
            label: 'Semibold'
        },
        {
            value: '700',
            label: 'Bold'
        }
    ];

    let role = $state<FontRole>('body');

    const font = $derived(studio.draft.theme[fontRoles[role].key]);
    const heading = $derived<TextStyle>({
        label: 'Heading',
        size: {
            value: studio.draft.headerSize,
            min: HEADER_SIZE_RANGE.min,
            max: HEADER_SIZE_RANGE.max,
            step: 1,
            format: formatPx,
            commit: (value) => {
                studio.setHeaderSize(value);
            }
        },
        weight: studio.draft.headerWeight,
        changed:
            studio.draft.headerSize !== studio.baseDraft.headerSize ||
            studio.draft.headerWeight !== studio.baseDraft.headerWeight,
        setWeight: (weight) => {
            studio.setHeaderWeight(weight);
        },
        reset: () => {
            studio.setHeaderSize(studio.baseDraft.headerSize);
            studio.setHeaderWeight(studio.baseDraft.headerWeight);
        }
    });
    const styles = $derived<TextStyle[]>([
        heading,
        textStyle('Body', 'body', textSizeRows.body),
        textStyle('Label', 'label', textSizeRows.label),
        textStyle('Button', 'button', textSizeRows.button),
        textStyle('Badge', 'badge', textSizeRows.badge),
        textStyle('Description', 'description')
    ]);

    function textStyle(label: string, weightRole: keyof RoleWeights, row?: TokenRow): TextStyle {
        const weight = studio.draft.roleWeights[weightRole];
        const baseWeight = studio.baseDraft.roleWeights[weightRole];

        return {
            label,
            size: row ? values.slider(row) : null,
            weight,
            changed: weight !== baseWeight || (row !== undefined && values.changed(row)),
            setWeight: (next) => {
                studio.setRoleWeight(weightRole, next);
            },
            reset: () => {
                studio.setRoleWeight(weightRole, baseWeight);

                if (row) {
                    values.reset(row);
                }
            }
        };
    }

    function isWeight(value: string): value is ThemeFontWeight {
        return weights.some((weight) => weight.value === value);
    }
</script>

<div class="flex flex-col gap-3">
    <DockSegments
        label="Font for"
        value={role}
        options={roles}
        class="self-start"
        onChange={(next) => {
            role = next;
        }}
    />

    {#key role}
        <FontTiles
            label={`${fontRoles[role].label} font`}
            value={font}
            options={fontRoles[role].options}
            inherited={studio.draft.theme.fontSans}
            onChange={(value) => {
                studio.setFont(role, value);
            }}
        />
    {/key}

    <div class="flex flex-col">
        {#each styles as style (style.label)}
            <DockRow
                label={style.label}
                changed={style.changed}
                onReset={style.reset}
                class="max-sm:grid-cols-[5rem_minmax(0,1fr)] max-sm:gap-2"
            >
                <span
                    class="grid grid-cols-[minmax(0,1fr)_7.125rem] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_7.5rem] sm:gap-3"
                >
                    {#if style.size}
                        <DockSlider
                            label={`${style.label} size`}
                            value={style.size.value}
                            min={style.size.min}
                            max={style.size.max}
                            step={style.size.step}
                            format={style.size.format}
                            onChange={style.size.commit}
                        />
                    {:else}
                        <span></span>
                    {/if}
                    <DockSelect
                        label={`${style.label} weight`}
                        value={style.weight}
                        options={weights}
                        onChange={(value) => {
                            if (isWeight(value)) {
                                style.setWeight(value);
                            }
                        }}
                    />
                </span>
            </DockRow>
        {/each}
    </div>
</div>
