<script lang="ts">
    import * as Alert from '@sivir-ui/svelte/components/alert';
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as CodeBlock from '@sivir-ui/svelte/components/code-block';

    const code = `const client = new Client({
    region: 'eu-west',
    timeout: 5000
});

await client.events.send(event);`;
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Connect your app</Card.Title>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <CodeBlock.Root value="ts">
            <CodeBlock.Content value="ts" {code} lang="typescript" copyPlacement="overlay" />
        </CodeBlock.Root>
        <Alert.Root variant="success">
            <Alert.Title>First event received</Alert.Title>
        </Alert.Root>
    </Card.Content>
</Card.Root>
