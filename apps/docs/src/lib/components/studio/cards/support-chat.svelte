<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Message from '@sivir-ui/svelte/components/message';
    import DitherAvatar from '../dither-avatar.svelte';
</script>

<Card.Root>
    <Card.Header class="flex-row items-center gap-3">
        <DitherAvatar name="Sofia Davis" />
        <div class="flex min-w-0 flex-1 flex-col">
            <Card.Title>Sofia Davis</Card.Title>
            <Card.Description>m@example.com</Card.Description>
        </div>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <Message.Root from="assistant">
            <Message.Content>Hi, how can I help you today?</Message.Content>
        </Message.Root>
        <Message.Root from="user">
            <Message.Content>I'm having trouble with my account.</Message.Content>
        </Message.Root>
        <Message.Root from="assistant">
            <Message.Content>What seems to be the problem?</Message.Content>
        </Message.Root>
        <Message.Root from="user">
            <Message.Content>I can't sign in.</Message.Content>
        </Message.Root>
    </Card.Content>
    <Card.Footer>
        <Input placeholder="Type your message…" aria-label="Message" class="w-full" />
    </Card.Footer>
</Card.Root>
