<script lang="ts">
    import * as Select from '@sivir-ui/svelte/components/select';

    let team = $state('');
</script>

<Select.Root bind:value={team}>
    <Select.Trigger class="w-56" aria-label="Team">
        <Select.Value placeholder="Choose a team" />
    </Select.Trigger>
    <Select.Content>
        <Select.Item value="design">Design</Select.Item>
        <Select.Item value="engineering">Engineering</Select.Item>
        <Select.Item value="support">Support</Select.Item>
    </Select.Content>
</Select.Root>
