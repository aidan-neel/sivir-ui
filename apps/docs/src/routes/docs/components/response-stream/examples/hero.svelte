<script lang="ts">
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';

    let {
        speed = 10,
        source = 'stream'
    }: {
        speed?: number;
        source?: 'stream' | 'text';
    } = $props();

    const text =
        'The guest code moves over when the saved cart has none. If both have one, the merge keeps the code that saves the shopper more, and a tie goes to the guest code because that is the one they typed last.';

    function wait(ms: number) {
        return new Promise<void>((resolve) => {
            setTimeout(resolve, ms);
        });
    }

    async function* streamText() {
        const parts = text.split(/(\s+)/);
        for (const part of parts) {
            yield part;
            await wait(30);
        }
    }
</script>

<div class="w-full max-w-xl">
    <ResponseStream textStream={source === 'stream' ? streamText() : text} {speed} />
</div>
