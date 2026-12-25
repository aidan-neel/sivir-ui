<script lang="ts">
    import * as Conversation from '@sivir-ui/svelte/components/conversation';
    import type { Snippet } from 'svelte';

    let { follow, children }: { follow: boolean; children: Snippet } = $props();
</script>

<Conversation.Root {follow} class="h-svh bg-background text-foreground">
    <Conversation.Content transcriptClass="max-w-2xl py-8 sm:py-12">
        {@render children()}
    </Conversation.Content>
    <Conversation.ScrollButton />
</Conversation.Root>
