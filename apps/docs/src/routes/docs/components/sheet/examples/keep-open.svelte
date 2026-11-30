<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Sheet from '@sivir-ui/svelte/components/sheet';

    let open = $state(false);
    let name = $state('Design review');
</script>

<Sheet.Root bind:open>
    <Sheet.Trigger variant="outline">Rename project</Sheet.Trigger>
    <Sheet.Content allowClickOutside={false}>
        <Sheet.Header>
            <Sheet.Title>Rename project</Sheet.Title>
            <Sheet.Description>The new name shows up for everyone on the team.</Sheet.Description>
        </Sheet.Header>
        <Input bind:value={name} label="Project name" />
        <Sheet.Footer>
            <Sheet.Close>Cancel</Sheet.Close>
            <Button disabled={name.trim().length === 0} onclick={() => (open = false)}>Save</Button>
        </Sheet.Footer>
    </Sheet.Content>
</Sheet.Root>
