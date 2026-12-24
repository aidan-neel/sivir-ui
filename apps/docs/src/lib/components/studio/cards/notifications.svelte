<script lang="ts">
    import * as Alert from '@sivir-ui/svelte/components/alert';
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Slider from '@sivir-ui/svelte/components/slider';
    import * as ToggleGroup from '@sivir-ui/svelte/components/toggle-group';

    let volume = $state(64);
    let notificationChannel = $state('mentions');
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Notifications</Card.Title>
        <Card.Description>Choose what reaches your inbox.</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <ToggleGroup.Root type="single" bind:value={notificationChannel} class="w-full">
            <ToggleGroup.Item value="all" class="flex-1">All</ToggleGroup.Item>
            <ToggleGroup.Item value="mentions" class="flex-1">Mentions</ToggleGroup.Item>
            <ToggleGroup.Item value="none" class="flex-1">None</ToggleGroup.Item>
        </ToggleGroup.Root>
        <Slider.Root
            bind:value={volume}
            min={0}
            max={100}
            step={1}
            label="Alert volume"
            format={(value) => {
                return `${value}%`;
            }}
        />
        <Alert.Root variant="info">
            <Alert.Title>Quiet hours are on</Alert.Title>
            <Alert.Description>Alerts pause from 10 PM to 7 AM.</Alert.Description>
        </Alert.Root>
    </Card.Content>
</Card.Root>
