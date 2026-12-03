<script lang="ts">
    import Delete02Icon from '@hugeicons/core-free-icons/Delete02Icon';
    import Download01Icon from '@hugeicons/core-free-icons/Download01Icon';
    import SendIcon from '@hugeicons/core-free-icons/SendIcon';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<div class="flex items-center gap-2">
    <Button variant="ghost" aria-label="Download"><Icon icon={Download01Icon} size={14} /></Button>
    <Button variant="ghost" aria-label="Send"><Icon icon={SendIcon} size={14} /></Button>
    <Button variant="ghost" aria-label="Delete"><Icon icon={Delete02Icon} size={14} /></Button>
</div>
