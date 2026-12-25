<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';

    const steps = [
        {
            title: 'Reading how the two carts are merged',
            body: 'Items are copied from the guest cart, then the rest of it is dropped.'
        },
        {
            title: 'Checking whether codes can stack',
            body: 'Checkout accepts one code, so a second one replaces the first.'
        },
        {
            title: 'Comparing what each code saves',
            body: 'WELCOME15 takes off more than the saved code in all 40 test carts.'
        }
    ];

    let run = $state(0);
    let shown = $state(1);
    let done = $state(0);
    let streaming = $state(true);
    let open = $state(true);

    const status = $derived(streaming ? steps[shown - 1].title : undefined);

    function next() {
        done += 1;

        if (done < steps.length) {
            shown += 1;

            return;
        }

        streaming = false;
    }

    function replay() {
        shown = 1;
        done = 0;
        streaming = true;
        run += 1;
    }
</script>

<div class="flex flex-col items-start gap-4">
    <Reasoning.Root {streaming} bind:open>
        <Reasoning.Trigger {status} />
        <Reasoning.Content>
            {#key run}
                <Reasoning.Steps>
                    {#each steps.slice(0, shown) as step, index (step.title)}
                        <Reasoning.Step
                            title={step.title}
                            status={index < done ? 'complete' : 'active'}
                        >
                            <ResponseStream
                                textStream={step.body}
                                speed={8}
                                class="text-foreground-muted"
                                onComplete={next}
                            />
                        </Reasoning.Step>
                    {/each}
                </Reasoning.Steps>
            {/key}
        </Reasoning.Content>
    </Reasoning.Root>
    <Button variant="ghost" disabled={streaming} onclick={replay}>Replay</Button>
</div>
