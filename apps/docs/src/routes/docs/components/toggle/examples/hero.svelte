<script lang="ts">
    import BoldIcon from '@hugeicons/core-free-icons/BoldIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { Toggle } from '@sivir-ui/svelte/components/toggle';
    import { type ToggleSettings, toggleIconSize } from '../playground/playground';

    let { variant, size, disabled, pressed = $bindable() }: ToggleSettings = $props();
</script>

<Toggle bind:pressed {variant} {size} {disabled} aria-label="Bold">
    <Icon icon={BoldIcon} size={toggleIconSize(size)} />
</Toggle>
