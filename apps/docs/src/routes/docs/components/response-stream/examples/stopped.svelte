<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';
    import { onMount } from 'svelte';

    const words =
        'Two codes can’t stack, so the merge keeps the one that saves the shopper more. When they save the same amount, it keeps the guest code, because that is the one they typed last.'.split(
            ' '
        );

    let count = $state(0);
    let streaming = $state(true);
    let timer: ReturnType<typeof setInterval> | undefined;

    const text = $derived(words.slice(0, count).join(' '));
    const finished = $derived(count === words.length);

    function stop() {
        clearInterval(timer);
        streaming = false;
    }

    function write() {
        streaming = true;
        timer = setInterval(() => {
            count += 1;
            if (finished) {
                stop();
            }
        }, 110);
    }

    onMount(() => {
        write();

        return () => clearInterval(timer);
    });
</script>

<div class="flex items-start justify-between gap-5">
    <ResponseStream class="min-w-0 flex-1" textStream={text} {streaming} />
    {#if streaming}
        <Button variant="secondary" size="sm" onclick={stop}>Stop</Button>
    {:else if !finished}
        <Button variant="secondary" size="sm" onclick={write}>Continue</Button>
    {/if}
</div>
