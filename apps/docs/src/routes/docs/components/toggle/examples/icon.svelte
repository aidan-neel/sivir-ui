<script lang="ts">
    import BellIcon from '@hugeicons/core-free-icons/BellIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { Toggle } from '@sivir-ui/svelte/components/toggle';

    let notifications = $state(true);
</script>

<Toggle bind:pressed={notifications} aria-label="Notifications">
    <Icon icon={BellIcon} size={14} />
</Toggle>
