<script lang="ts">
    import * as Message from '@sivir-ui/svelte/components/message';
</script>

<div class="space-y-7">
    <Message.Root from="user">
        <Message.Content>Summarize the incident report from last night.</Message.Content>
    </Message.Root>
    <Message.Root from="assistant" status="error">
        <Message.Content>The report couldn't be loaded. Try again in a moment.</Message.Content>
    </Message.Root>
    <Message.Root from="system">
        <Message.Content>Connection restored</Message.Content>
    </Message.Root>
</div>
