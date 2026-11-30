<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { inlineCodeClasses } from '@sivir-ui/svelte/components/typography/variants';
    import { acceptedTypeOwner, type ComponentApiSection } from '#lib/component-docs.js';
    import { resolve } from '$app/paths';

    let { parts }: { parts: readonly ComponentApiSection[] } = $props();

    const cell = 'py-2.5 align-top max-sm:py-0';
    const mobileLabel = 'text-foreground-muted sm:hidden';
    const commaList = new Intl.ListFormat('en', {
        type: 'unit',
        style: 'short'
    });
    const andList = new Intl.ListFormat('en', {
        type: 'conjunction'
    });
    const escapes: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;'
    };

    function prose(text: string): string {
        return text
            .replace(/[&<>"]/g, (char) => escapes[char] ?? char)
            .replace(/`([^`]+)`/g, `<code class="${inlineCodeClasses}">$1</code>`);
    }

    function typeHref(owner: string): string {
        return `${resolve(`/docs/components/${owner}` as '/docs/components/accordion')}#api-reference`;
    }
</script>

<section id="api-reference" class="mt-12 flex scroll-mt-20 flex-col gap-10">
    <Typography.H2 class="docs-section-heading">API reference</Typography.H2>

    {#each parts as part (part.name)}
        <div class="flex flex-col gap-3">
            <div class="flex flex-col gap-1">
                <Typography.H3 class="docs-subsection-heading font-mono">{part.name}</Typography.H3>
                {#if part.summary}
                    <Typography.Text variant="supporting" class="my-0">
                        {@html prose(part.summary)}
                    </Typography.Text>
                {/if}
                {#if part.aliases.length}
                    <Typography.Text variant="supporting" class="my-0">
                        Also exported as
                        {#each commaList.formatToParts(part.aliases) as entry, index (index)}
                            {#if entry.type === 'literal'}
                                {entry.value}
                            {:else}
                                <Typography.InlineCode>{entry.value}</Typography.InlineCode>
                            {/if}
                        {/each}
                    </Typography.Text>
                {/if}
            </div>

            {#if part.props.length}
                <table class="relative w-full table-fixed border-collapse text-left text-sm">
                    <thead class="max-sm:sr-only">
                        <tr class="border-b border-border text-foreground-muted">
                            <th scope="col" class="w-[34%] py-2 pe-4 font-medium">Prop</th>
                            <th scope="col" class="w-[44%] py-2 pe-4 font-medium">Type</th>
                            <th scope="col" class="py-2 font-medium">Default</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each part.props as prop (prop.name)}
                            <tr
                                class="border-b border-border last:border-b-0 max-sm:flex max-sm:flex-col max-sm:gap-1.5 max-sm:py-3"
                            >
                                <th scope="row" class="{cell} pe-4 font-normal">
                                    <span class="flex flex-wrap items-baseline gap-x-2">
                                        <code
                                            class="font-mono font-medium text-foreground [overflow-wrap:anywhere]"
                                            >{prop.name}</code
                                        >
                                        {#if prop.required}
                                            <span class="text-foreground-muted">required</span>
                                        {/if}
                                        {#if prop.bindable}
                                            <span class="text-foreground-muted">bindable</span>
                                        {/if}
                                    </span>
                                    {#if prop.description}
                                        <span class="mt-1 block text-pretty text-foreground-muted">
                                            {@html prose(prop.description)}
                                        </span>
                                    {/if}
                                </th>
                                <td class="{cell} pe-4">
                                    <span class={mobileLabel}>Type</span>
                                    <code class="font-mono text-foreground [overflow-wrap:anywhere]"
                                        >{prop.type}</code
                                    >
                                </td>
                                <td class={[cell, prop.default === undefined && 'max-sm:hidden']}>
                                    {#if prop.default !== undefined}
                                        <span class={mobileLabel}>Default</span>
                                        <code
                                            class="font-mono text-foreground [overflow-wrap:anywhere]"
                                            >{prop.default}</code
                                        >
                                    {:else}
                                        <span class="text-foreground-muted">-</span>
                                    {/if}
                                </td>
                            </tr>
                        {/each}
                    </tbody>
                </table>
            {:else if !part.accepts.length}
                <Typography.Text variant="supporting" class="my-0">Takes no props.</Typography.Text>
            {/if}

            {#if part.accepts.length}
                <Typography.Text variant="supporting" class="my-0">
                    {part.props.length ? 'Also accepts' : 'Accepts'}
                    {#each andList.formatToParts(part.accepts) as entry, index (index)}
                        {@const owner = acceptedTypeOwner(entry.value)}
                        {#if entry.type === 'literal'}
                            {entry.value}
                        {:else if owner}
                            <a
                                href={typeHref(owner)}
                                class="text-foreground underline underline-offset-2"
                                ><Typography.InlineCode>{entry.value}</Typography.InlineCode></a
                            >
                        {:else}
                            <Typography.InlineCode>{entry.value}</Typography.InlineCode>
                        {/if}
                    {/each}
                </Typography.Text>
            {/if}
        </div>
    {/each}
</section>
