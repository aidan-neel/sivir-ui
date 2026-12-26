<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';

    const thoughts = [
        'Reading how the two carts are merged',
        'Checking whether codes can stack',
        'Comparing what each code saves'
    ];

    let thought = $state(0);
    let writing = $state(true);

    const thinking = $derived(thought < thoughts.length);

    $effect(() => {
        if (thought >= thoughts.length) {
            return;
        }

        const timer = setTimeout(() => {
            thought += 1;
        }, 2200);

        return () => {
            clearTimeout(timer);
        };
    });

    function replay() {
        thought = 0;
        writing = true;
    }
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<div class="flex min-h-56 flex-col gap-7">
    <Message.Root from="user">
        <Message.Content>What happens if the saved cart already has its own code?</Message.Content>
    </Message.Root>
    <Message.Root from="assistant" status={writing ? 'streaming' : 'idle'}>
        {#if !thinking}
            <Message.Content>
                <Reasoning.Root duration={7}>
                    <Reasoning.Trigger />
                    <Reasoning.Content>
                        <p>
                            Codes can’t stack at checkout, so moving the guest code over has to
                            replace the saved one or lose to it.
                        </p>
                        <p>Savings decide it. On a tie, the code typed most recently wins.</p>
                    </Reasoning.Content>
                </Reasoning.Root>
                <ResponseStream
                    textStream="Two codes can’t stack, so the merge keeps the one that saves the shopper more."
                    onComplete={() => {
                        writing = false;
                    }}
                />
            </Message.Content>
        {/if}
        <Message.Signature name="Ada" {avatar} status={thinking ? thoughts[thought] : undefined}>
            {#snippet action()}
                {#if !writing}
                    <Button variant="ghost" size="sm" onclick={replay}>Replay</Button>
                {/if}
            {/snippet}
        </Message.Signature>
    </Message.Root>
</div>
