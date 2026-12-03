<script lang="ts">
    import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as Message from '@sivir-ui/svelte/components/message';

    const reply =
        'The deploy failed because the build cache was stale. Clearing it and rerunning the job fixed the issue.';
</script>

<Message.Root from="assistant" name="Assistant" timestamp="2:14 PM">
    <Message.Content>{reply}</Message.Content>
    <Message.Actions aria-label="Response actions">
        <CopyButton text={reply} label="Copy response" />
        <Button variant="ghost" size="icon" aria-label="Regenerate response">
            <RotateCcw />
        </Button>
    </Message.Actions>
</Message.Root>
