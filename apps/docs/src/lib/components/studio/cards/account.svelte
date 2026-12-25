<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Tabs from '@sivir-ui/svelte/components/tabs';

    let tab = $state('profile');
</script>

<Card.Root>
    <Card.Content>
        <Tabs.Root bind:value={tab} variant="segmented">
            <Tabs.List class="w-full">
                <Tabs.Trigger value="profile" class="flex-1">Profile</Tabs.Trigger>
                <Tabs.Trigger value="password" class="flex-1">Password</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="profile" class="flex flex-col gap-4 pt-4">
                <Input label="Name" value="Sofia Davis" />
                <Input label="Username" value="sofiad" />
                <Button class="self-start">Save profile</Button>
            </Tabs.Content>
            <Tabs.Content value="password" class="flex flex-col gap-4 pt-4">
                <Input label="Current password" type="password" />
                <Input label="New password" type="password" />
                <Button class="self-start">Change password</Button>
            </Tabs.Content>
        </Tabs.Root>
    </Card.Content>
</Card.Root>
