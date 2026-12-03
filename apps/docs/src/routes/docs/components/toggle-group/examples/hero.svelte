<script lang="ts">
    import TextAlignCenterIcon from '@hugeicons/core-free-icons/TextAlignCenterIcon';
    import TextAlignLeftIcon from '@hugeicons/core-free-icons/TextAlignLeftIcon';
    import TextAlignRightIcon from '@hugeicons/core-free-icons/TextAlignRightIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as ToggleGroup from '@sivir-ui/svelte/components/toggle-group';
    import type { ToggleGroupSettings } from '../playground/playground';

    let {
        type,
        disabled,
        value = $bindable()
    }: ToggleGroupSettings & {
        value: string | string[] | undefined;
    } = $props();
</script>

<ToggleGroup.Root {type} {disabled} bind:value>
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
