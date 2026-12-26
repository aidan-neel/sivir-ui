<script lang="ts">
    import { untrack } from 'svelte';
    import type { ThreadPart } from '.';
    import ThreadCitation from './thread-citation.svelte';
    import ThreadText from './thread-text.svelte';

    let { answer, live }: { answer: ThreadPart[][]; live: boolean } = $props();

    let revealed = $state(untrack(() => (live ? 0 : Number.POSITIVE_INFINITY)));

    const lastIndex = $derived(answer.flat().length - 1);
    const starts = $derived(
        answer.map((_, paragraphIndex) => {
            return answer.slice(0, paragraphIndex).flat().length;
        })
    );

    function reveal(index: number) {
        revealed = Math.max(revealed, index + 1);
    }
</script>

{#each answer as paragraph, paragraphIndex (paragraphIndex)}
    {#if paragraph.length > 0 && starts[paragraphIndex] <= revealed}
        <p class="m-0">
            {#each paragraph as part, partIndex (partIndex)}
                {@const index = starts[paragraphIndex] + partIndex}
                {#if index <= revealed}
                    {#if part.sources?.length}
                        <ThreadCitation
                            text={part.text}
                            sources={part.sources}
                            live={live && index === revealed}
                            streaming={live && index === lastIndex}
                            settled={index < revealed}
                            onComplete={() => {
                                reveal(index);
                            }}
                        />
                    {:else}
                        <ThreadText
                            class="inline"
                            text={part.text}
                            {live}
                            streaming={live && index === lastIndex}
                            onComplete={() => {
                                reveal(index);
                            }}
                        />
                    {/if}
                    {' '}
                {/if}
            {/each}
        </p>
    {/if}
{/each}
