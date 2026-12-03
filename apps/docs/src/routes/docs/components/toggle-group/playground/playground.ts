export type ToggleGroupType = 'single' | 'multiple';

export type ToggleGroupSettings = {
    type: ToggleGroupType;
    disabled: boolean;
};

export const toggleGroupDefaults: ToggleGroupSettings = {
    type: 'single',
    disabled: false
};

function rootProps(settings: ToggleGroupSettings) {
    const props: string[] = [];

    if (settings.type !== 'single') {
        props.push(`type="${settings.type}"`);
    }
    props.push('bind:value={alignment}');

    if (settings.disabled) {
        props.push('disabled');
    }
    return props.join(' ');
}

export function toggleGroupCode(settings: ToggleGroupSettings) {
    const initial = settings.type === 'multiple' ? "['center']" : "'center'";

    return `<script lang="ts">
    import TextAlignCenterIcon from '@hugeicons/core-free-icons/TextAlignCenterIcon';
    import TextAlignLeftIcon from '@hugeicons/core-free-icons/TextAlignLeftIcon';
    import TextAlignRightIcon from '@hugeicons/core-free-icons/TextAlignRightIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as ToggleGroup from '@sivir-ui/svelte/components/toggle-group';

    let alignment = $state(${initial});
</script>

<ToggleGroup.Root ${rootProps(settings)}>
    <ToggleGroup.Item value="left" aria-label="Align left">
        <Icon icon={TextAlignLeftIcon} size={14} />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="center" aria-label="Align center">
        <Icon icon={TextAlignCenterIcon} size={14} />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="right" aria-label="Align right">
        <Icon icon={TextAlignRightIcon} size={14} />
    </ToggleGroup.Item>
</ToggleGroup.Root>
`;
}

export function changedToggleGroupProps(settings: ToggleGroupSettings) {
    const keys = Object.keys(toggleGroupDefaults) as (keyof ToggleGroupSettings)[];

    return keys.filter((key) => {
        return settings[key] !== toggleGroupDefaults[key];
    }).length;
}
