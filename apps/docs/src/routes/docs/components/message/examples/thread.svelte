<script lang="ts">
    import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as Message from '@sivir-ui/svelte/components/message';

    const turns = [
        {
            prompt: 'Why did the deploy fail?',
            reply: 'The build cache was stale. I cleared it and ran the job again, and it passed.',
            time: '2:14 PM'
        },
        {
            prompt: 'Can you stop that from happening again?',
            reply: 'Yes. The cache key now includes the lockfile, so a dependency change starts a clean build.',
            time: '2:16 PM'
        }
    ];
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<div class="flex flex-col gap-8">
    {#each turns as turn (turn.prompt)}
        <Message.Root from="user">
            <Message.Content>{turn.prompt}</Message.Content>
        </Message.Root>
        <Message.Root from="assistant">
            <Message.Content>{turn.reply}</Message.Content>
            <Message.Signature name="Ada" timestamp={turn.time} {avatar}>
                <Message.Actions>
                    <CopyButton text={turn.reply} label="Copy reply" />
                    <Button variant="ghost" size="icon" aria-label="Try again">
                        <RotateCcw />
                    </Button>
                </Message.Actions>
            </Message.Signature>
        </Message.Root>
    {/each}
</div>
