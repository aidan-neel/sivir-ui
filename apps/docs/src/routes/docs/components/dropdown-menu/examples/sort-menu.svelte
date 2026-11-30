<script lang="ts">
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import Star from '@lucide/svelte/icons/star';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';

    const options = ['Most starred', 'Recently updated', 'Alphabetical', 'Oldest first'];
    let selected = $state(options[0]);
</script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger variant="ghost" size="md" class="w-56 justify-between">
        <Star size={13} />
        {selected}
        <ChevronDown size={11} class="text-foreground-muted" />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="w-56">
        <DropdownMenu.RadioGroup bind:value={selected}>
            {#each options as option (option)}
                <DropdownMenu.RadioItem value={option}>{option}</DropdownMenu.RadioItem>
            {/each}
        </DropdownMenu.RadioGroup>
    </DropdownMenu.Content>
</DropdownMenu.Root>
