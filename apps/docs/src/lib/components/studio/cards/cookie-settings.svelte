<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Switch } from '@sivir-ui/svelte/components/switch';

    let cookieFunctional = $state(true);
    let cookieAnalytics = $state(false);
    let cookieMarketing = $state(false);
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Cookie settings</Card.Title>
        <Card.Description>Manage your cookie preferences.</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <Switch checked disabled label="Strictly necessary" description="Required to sign in." />
        <Switch
            bind:checked={cookieFunctional}
            label="Functional"
            description="Remember language and layout choices."
        />
        <Switch
            bind:checked={cookieAnalytics}
            label="Analytics"
            description="Help us understand how the product is used."
        />
        <Switch
            bind:checked={cookieMarketing}
            label="Marketing"
            description="Personalize offers across sites."
        />
    </Card.Content>
    <Card.Footer>
        <Button variant="outline" class="w-full">Save preferences</Button>
    </Card.Footer>
</Card.Root>
