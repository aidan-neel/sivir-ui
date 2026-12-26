<script lang="ts">
    import type { AnatomyNode } from '#lib/component-docs.js';
    import DocsSection from './docs-section.svelte';

    let { parts }: { parts: readonly AnatomyNode[] } = $props();
</script>

{#snippet branch(nodes: readonly AnatomyNode[], depth: number)}
    <ul
        class={[
            'm-0 list-none p-0 sm:grid',
            depth
                ? 'sm:col-span-2 sm:grid-cols-subgrid'
                : 'sm:grid-cols-[minmax(42%,max-content)_minmax(0,1fr)]'
        ]}
    >
        {#each nodes as node (node.name)}
            <li class="sm:col-span-2 sm:grid sm:grid-cols-subgrid">
                <div
                    class="py-1.5 sm:col-span-2 sm:grid sm:grid-cols-subgrid sm:items-baseline"
                    style:--indent={`${depth * 20}px`}
                >
                    <div class="ps-(--indent) pe-6">
                        <a
                            href={`#${node.apiId}`}
                            class="rounded-[var(--radius-sm)] font-mono text-[13px] leading-[22px] text-foreground no-underline outline-none underline-offset-4 hover:underline focus-visible:shadow-[var(--focus-ring)]"
                            >{node.name}</a
                        >
                    </div>
                    <p
                        class="m-0 max-sm:ps-(--indent) text-[14px] leading-[22px] text-foreground-muted"
                    >
                        {node.description}
                    </p>
                </div>
                {#if node.children.length}
                    {@render branch(node.children, depth + 1)}
                {/if}
            </li>
        {/each}
    </ul>
{/snippet}

<DocsSection id="anatomy" title="Anatomy"> {@render branch(parts, 0)} </DocsSection>
