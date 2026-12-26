<script lang="ts">
    import * as Source from '@sivir-ui/svelte/components/source';
    import { untrack } from 'svelte';
    import { fade } from 'svelte/transition';
    import type { ThreadSource } from '.';
    import { chipIn } from './motion';
    import ThreadText from './thread-text.svelte';

    let {
        text,
        sources,
        live,
        streaming,
        settled,
        onComplete
    }: {
        text: string;
        sources: ThreadSource[];
        live: boolean;
        streaming: boolean;
        settled: boolean;
        onComplete: () => void;
    } = $props();

    const animated = untrack(() => live);
    const textFade = animated ? 450 : 0;
    const claim = $derived(text.replace(/[\s.,;:!?…]+$/, ''));
    const ending = $derived(text.slice(claim.length).trimEnd());
</script>

{#snippet punctuation()}
    {#if settled && ending}
        <span in:fade={{ delay: textFade, duration: animated ? 120 : 0 }}>{ending}</span>
    {/if}
{/snippet}

<Source.Root href={sources[0].href}>
    <Source.Claim>
        <ThreadText class="inline" text={claim} {live} {streaming} {onComplete} />
    </Source.Claim>{@render punctuation()}
    {#if settled}
        {#each sources as source, index (source.href)}
            <span in:chipIn|global={{ delay: textFade + index * 60 }} class="inline-block">
                <Source.Icon src={source.icon} />
            </span>
            {' '}
        {/each}
        <Source.Content>
            <Source.Pager />
            {#each sources as source (source.href)}
                <Source.Item href={source.href}>
                    <Source.Icon src={source.icon} />
                    <Source.Label>{source.domain}</Source.Label>
                    <Source.Title>{source.title}</Source.Title>
                    {#each source.quotes ?? [] as quote (quote)}
                        <Source.Quote>{quote}</Source.Quote>
                    {/each}
                    {#if source.description}
                        <Source.Description>{source.description}</Source.Description>
                    {/if}
                </Source.Item>
            {/each}
        </Source.Content>
    {/if}
</Source.Root>
