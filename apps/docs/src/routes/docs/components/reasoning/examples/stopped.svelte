<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';

    let run = $state<'stopped' | 'thinking' | 'done'>('stopped');

    const streaming = $derived(run === 'thinking');
    const durations = {
        stopped: 6,
        thinking: undefined,
        done: 5
    };

    $effect(() => {
        if (!streaming) {
            return;
        }

        const timer = setTimeout(() => {
            run = 'done';
        }, 5000);

        return () => {
            clearTimeout(timer);
        };
    });

    function retry() {
        run = 'thinking';
    }
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<Reasoning.Root {streaming} stopped={run === 'stopped'} duration={durations[run]}>
    <Reasoning.Trigger name="Ada" {avatar} status="Checking whether codes can stack">
        {#snippet action({ stopped })}
            {#if stopped}
                <Button variant="secondary" size="sm" onclick={retry}>Try again</Button>
            {/if}
        {/snippet}
    </Reasoning.Trigger>
    <Reasoning.Content>
        <p>
            The guest cart and the saved cart are both live for a moment during sign-in, and items
            are copied across.
        </p>
    </Reasoning.Content>
</Reasoning.Root>
