<script lang="ts">
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';
    import { onMount } from 'svelte';

    const reply =
        'The migration finished. 1,284 rows moved, 3 were skipped for missing owners, and the old table is now read-only.';

    let text = $state('');
    let streaming = $state(true);
    let revealed = $state(false);

    onMount(() => {
        const words = reply.split(' ');
        let count = 0;
        const timer = setInterval(() => {
            count += 1;
            text = words.slice(0, count).join(' ');
            if (count === words.length) {
                clearInterval(timer);
                streaming = false;
            }
        }, 90);

        return () => clearInterval(timer);
    });
</script>

<div class="flex flex-col gap-3">
    <ResponseStream textStream={text} {streaming} onComplete={() => (revealed = true)} />
    <p class="text-xs text-foreground-muted" role="status">
        {revealed ? 'Response complete' : 'Receiving response…'}
    </p>
</div>
