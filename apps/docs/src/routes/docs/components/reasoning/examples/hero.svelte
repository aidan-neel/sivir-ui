<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import {
        type ReasoningSettings,
        reasoningSummary,
        reasoningThoughts
    } from '../playground/playground';

    let {
        settings = $bindable()
    }: {
        settings: ReasoningSettings;
    } = $props();

    let thought = $state(0);
    let open = $state(false);
    const thinking = $derived(settings.state === 'thinking');
    const durations = {
        thinking: undefined,
        done: 12,
        stopped: 6
    };

    $effect(() => {
        if (!thinking) {
            return;
        }

        thought = 0;
        const timer = setInterval(() => {
            thought = (thought + 1) % reasoningThoughts.length;
        }, 2400);

        return () => {
            clearInterval(timer);
        };
    });
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<Reasoning.Root
    streaming={thinking}
    stopped={settings.state === 'stopped'}
    duration={durations[settings.state]}
    bind:open
>
    <Reasoning.Trigger
        name={settings.identity ? 'Ada' : undefined}
        avatar={settings.identity ? avatar : undefined}
        status={reasoningThoughts[thought]}
        summary={settings.summary ? reasoningSummary : undefined}
    >
        {#snippet action({ stopped })}
            {#if stopped}
                <Button
                    variant="secondary"
                    size="sm"
                    onclick={() => {
                        settings.state = 'thinking';
                    }}
                >
                    Try again
                </Button>
            {/if}
        {/snippet}
    </Reasoning.Trigger>
    <Reasoning.Content>
        <p>
            The guest cart and the saved cart are both live for a moment during sign-in. Items are
            copied across, then the guest cart is dropped with everything else on it.
        </p>
        <p>
            Codes can’t stack at checkout, so moving the guest code over has to replace the saved
            one or lose to it.
        </p>
        <p>
            Savings decide it. On a tie, the guest code is the one they typed most recently, so it
            wins.
        </p>
    </Reasoning.Content>
</Reasoning.Root>
