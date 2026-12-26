<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { acceptedAttributes } from '#lib/api-text.js';
    import { acceptedTypeOwner, type ComponentApiSection } from '#lib/component-docs.js';
    import { resolve } from '$app/paths';

    let { part }: { part: ComponentApiSection } = $props();

    const list = new Intl.ListFormat('en', {
        type: 'conjunction'
    });

    const names = $derived([
        ...part.commonProps.map((prop) => {
            return prop.name;
        }),
        ...part.accepts
    ]);
    const sentence = $derived([
        ...list.formatToParts(names),
        {
            type: 'literal',
            value: '.'
        }
    ]);
    const lead = $derived(part.props.length ? 'Also accepts' : 'Accepts');

    function requiredNote(name: string) {
        const isRequired = part.commonProps.some((prop) => {
            return prop.name === name && prop.required;
        });

        return isRequired ? ' (required)' : '';
    }

    function ownerHref(owner: string) {
        return `${resolve(`/docs/components/${owner}` as '/docs/components/accordion')}#api-reference`;
    }
</script>

{lead}
{#each sentence as entry, index (index)}
    {@const attributes = acceptedAttributes(entry.value)}
    {@const owner = acceptedTypeOwner(entry.value)}
    {#if entry.type === 'literal'}
        {entry.value}
    {:else if attributes?.element}
        all
        <Typography.InlineCode>{`<${attributes.element}>`}</Typography.InlineCode>
        attributes
    {:else if attributes}
        all {attributes.label} attributes
    {:else if owner}
        <a
            href={ownerHref(owner)}
            class="rounded-[var(--radius-sm)] text-foreground underline underline-offset-2 outline-none focus-visible:shadow-[var(--focus-ring)]"
            ><Typography.InlineCode>{entry.value}</Typography.InlineCode></a
        >
    {:else}
        <Typography.InlineCode>{entry.value}</Typography.InlineCode>{requiredNote(entry.value)}
    {/if}
{/each}
