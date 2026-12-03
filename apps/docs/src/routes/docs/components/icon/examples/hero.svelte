<script lang="ts">
    import Archive02Icon from '@hugeicons/core-free-icons/Archive02Icon';
    import Calendar03Icon from '@hugeicons/core-free-icons/Calendar03Icon';
    import Folder01Icon from '@hugeicons/core-free-icons/Folder01Icon';
    import InboxIcon from '@hugeicons/core-free-icons/InboxIcon';
    import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
    import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
    import { Icon } from '@sivir-ui/svelte/components/icon';

    const icons = [
        Search01Icon,
        InboxIcon,
        Folder01Icon,
        Calendar03Icon,
        Archive02Icon,
        Settings01Icon
    ];
</script>

<div class="flex items-center gap-5 text-foreground">
    {#each icons as icon, index (index)}
        <Icon {icon} size={20} />
    {/each}
</div>
