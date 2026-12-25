<script lang="ts">
    import Globe from '@lucide/svelte/icons/globe';
    import Lightbulb from '@lucide/svelte/icons/lightbulb';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import * as Source from '@sivir-ui/svelte/components/source';
    import { Spinner } from '@sivir-ui/svelte/components/spinner';
    import { themedSlide } from '@sivir-ui/svelte/transition';
    import type { ThreadStep } from '.';
    import { chipIn, iconIn } from './motion';
    import ThreadText from './thread-text.svelte';

    let { steps, live }: { steps: ThreadStep[]; live: boolean } = $props();

    function isActive(step: ThreadStep) {
        return live && step.status === 'active';
    }

    function stepTitle(step: ThreadStep) {
        if (step.kind === 'thought') {
            return step.title;
        }

        const latest = step.sources.at(-1);

        if (isActive(step)) {
            return latest ? `Reading ${latest.domain}` : `Searching for “${step.query}”`;
        }

        return latest ? `Searched for “${step.query}”` : `No results for “${step.query}”`;
    }
</script>

<Reasoning.Steps>
    {#each steps as step (step.id)}
        <Reasoning.Step
            title={stepTitle(step)}
            status={isActive(step) ? 'active' : 'complete'}
            collapsible={step.kind === 'search' && step.sources.length > 0}
        >
            {#snippet icon()}
                {#if step.kind === 'thought'}
                    <Lightbulb />
                {:else if isActive(step)}
                    <Spinner size={14} aria-hidden="true" />
                {:else}
                    <span in:iconIn class="flex">
                        <Globe />
                    </span>
                {/if}
            {/snippet}

            {#if step.kind === 'thought'}
                <ThreadText
                    as="p"
                    class="m-0 text-sm"
                    text={step.text}
                    {live}
                    streaming={isActive(step)}
                />
            {:else if step.sources.length > 0}
                <div
                    in:themedSlide={{ durationVar: '--motion-duration-panel' }}
                    class="flex flex-wrap gap-1.5 pt-0.5"
                >
                    {#each step.sources as source (source.href)}
                        <span in:chipIn class="flex min-w-0">
                            <Source.Root href={source.href}>
                                <Source.Icon src={source.icon} fallback={source.domain} />
                                <Source.Label>{source.domain}</Source.Label>
                            </Source.Root>
                        </span>
                    {/each}
                </div>
            {/if}
        </Reasoning.Step>
    {/each}
</Reasoning.Steps>
