<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { apiPartId, type ComponentApiSection } from '#lib/component-docs.js';
    import ApiAccepts from './api-accepts.svelte';
    import ApiTable from './api-table.svelte';
    import DocsSection from './docs-section.svelte';
    import DocsSubsection from './docs-subsection.svelte';

    let { parts }: { parts: readonly ComponentApiSection[] } = $props();

    const list = new Intl.ListFormat('en', {
        type: 'conjunction'
    });

    const described = $derived(parts.filter((part) => part.props.length || part.aliases.length));
    const plain = $derived(parts.filter((part) => !described.includes(part)));
    const isSingle = $derived(parts.length === 1);

    function aliasList(part: ComponentApiSection) {
        return [
            ...list.formatToParts(part.aliases),
            {
                type: 'literal',
                value: '.'
            }
        ];
    }
</script>

{#snippet accepted(part: ComponentApiSection)}
    {#if part.commonProps.length || part.accepts.length}
        <ApiAccepts {part} />
    {:else if !part.props.length}
        Takes no props.
    {/if}
{/snippet}

{#snippet reference(part: ComponentApiSection)}
    {#if part.aliases.length}
        <Typography.Text variant="supporting">
            Also exported as
            {#each aliasList(part) as entry, index (index)}
                {#if entry.type === 'literal'}
                    {entry.value}
                {:else}
                    <Typography.InlineCode>{entry.value}</Typography.InlineCode>
                {/if}
            {/each}
        </Typography.Text>
    {/if}
    {#if part.props.length}
        <ApiTable label={part.name} props={part.props} />
    {/if}
    {#if part.commonProps.length || part.accepts.length}
        <Typography.Text variant="supporting">{@render accepted(part)}</Typography.Text>
    {/if}
{/snippet}

{#snippet plainParts()}
    <dl
        class="m-0 grid text-[14px] leading-[22px] sm:grid-cols-[minmax(30%,max-content)_minmax(0,1fr)] [&>dd]:max-sm:pb-3 [&>dd]:sm:py-1.5 [&>dt]:pe-6 [&>dt]:sm:py-1.5"
    >
        {#each plain as part (part.name)}
            <dt id={apiPartId(part.name)} class="scroll-mt-20">
                <code class="font-mono text-[13px] text-foreground [overflow-wrap:anywhere]"
                    >{part.name}</code
                >
            </dt>
            <dd class="m-0 text-foreground-muted">{@render accepted(part)}</dd>
        {/each}
    </dl>
{/snippet}

<DocsSection id="api-reference" title="API reference">
    {#if isSingle && described[0]}
        {@render reference(described[0])}
    {:else}
        {#each described as part (part.name)}
            <DocsSubsection id={apiPartId(part.name)} title={part.name}>
                {@render reference(part)}
            </DocsSubsection>
        {/each}
        {#if plain.length && described.length}
            <DocsSubsection id="api-other-parts" title="Other parts">
                {@render plainParts()}
            </DocsSubsection>
        {:else if plain.length}
            {@render plainParts()}
        {/if}
    {/if}
</DocsSection>
