<script lang="ts">
    import * as Source from '@sivir-ui/svelte/components/source';
    import type { ThreadSource } from '.';
    import { chipIn } from './motion';

    let { sources }: { sources: ThreadSource[] } = $props();

    const first = $derived(sources[0]);
</script>

<span in:chipIn class="inline-block">
    <Source.Root href={first.href} count={sources.length}>
        <Source.Icon src={first.icon} fallback={first.domain} />
        <Source.Label>{first.domain}</Source.Label>
        <Source.Count />
        <Source.Content>
            {#each sources as source (source.href)}
                <Source.Item href={source.href}>
                    <Source.Icon src={source.icon} fallback={source.domain} />
                    <Source.Label>{source.domain}</Source.Label>
                    <Source.Title>{source.title}</Source.Title>
                    {#if source.description}
                        <Source.Description>{source.description}</Source.Description>
                    {/if}
                </Source.Item>
            {/each}
        </Source.Content>
    </Source.Root>
</span>
