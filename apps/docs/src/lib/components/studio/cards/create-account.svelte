<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Typography from '@sivir-ui/svelte/components/typography';
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Create an account</Card.Title>
        <Card.Description>Enter your email below to create your account.</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <div class="grid grid-cols-2 gap-2">
            <Button variant="outline">GitHub</Button>
            <Button variant="outline">Google</Button>
        </div>
        <div class="flex items-center gap-3">
            <div class="h-px flex-1 bg-border"></div>
            <Typography.Metadata>Or continue with</Typography.Metadata>
            <div class="h-px flex-1 bg-border"></div>
        </div>
        <Input label="Email" type="email" placeholder="m@example.com" />
        <Input label="Password" type="password" />
    </Card.Content>
    <Card.Footer>
        <Button class="w-full">Create account</Button>
    </Card.Footer>
</Card.Root>
