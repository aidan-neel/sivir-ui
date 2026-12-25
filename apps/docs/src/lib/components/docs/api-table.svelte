<script lang="ts">
    import { descriptionList } from '#lib/api-text.js';
    import ApiProse from './api-prose.svelte';
    import type { ComponentApiProp } from './api-reference-types';

    let { label, props }: { label: string; props: readonly ComponentApiProp[] } = $props();

    const headClass = 'pb-1.5 text-[13px] leading-5 [font-weight:400] text-foreground-muted';
    const cellClass = 'py-2.5 align-top max-sm:py-0';
    const codeClass = 'font-mono text-[13px] text-foreground [overflow-wrap:anywhere]';
</script>

{#snippet description(text: string)}
    {@const { intro, items } = descriptionList(text)}
    <div class="mt-1 text-pretty text-foreground-muted">
        <ApiProse text={intro} />
        {#if items.length}
            <ul class="m-0 mt-1 flex list-disc flex-col gap-1 ps-4">
                {#each items as item (item)}
                    <li><ApiProse text={item} /></li>
                {/each}
            </ul>
        {/if}
    </div>
{/snippet}

<table
    aria-label={`${label} props`}
    class="relative w-full table-fixed border-collapse text-left text-[14px] leading-[22px]"
>
    <thead class="max-sm:sr-only">
        <tr>
            <th scope="col" class={['w-[30%] pe-6', headClass]}>Prop</th>
            <th scope="col" class={['pe-6', headClass]}>Type</th>
            <th scope="col" class={['w-[20%]', headClass]}>Default</th>
        </tr>
    </thead>
    <tbody>
        {#each props as prop (prop.name)}
            <tr
                class="border-t border-border max-sm:flex max-sm:flex-col max-sm:gap-0.5 max-sm:py-3"
            >
                <th scope="row" class={[cellClass, 'pe-6 [font-weight:400]']}>
                    <code class={[codeClass, '[font-weight:500]']}>{prop.name}</code>
                    {#if prop.required}
                        <span class="text-[13px] text-foreground-muted">required</span>
                    {/if}
                    {#if prop.bindable}
                        <span class="text-[13px] text-foreground-muted">bindable</span>
                    {/if}
                </th>
                <td class={[cellClass, 'sm:pe-6']}>
                    <code class={codeClass}>{prop.type}</code>
                    {#if prop.description}
                        {@render description(prop.description)}
                    {/if}
                </td>
                <td class={[cellClass, prop.default === undefined && 'max-sm:hidden']}>
                    {#if prop.default !== undefined}
                        <span class="text-foreground-muted sm:hidden">Default</span>
                        <code class={codeClass}>{prop.default}</code>
                    {/if}
                </td>
            </tr>
        {/each}
    </tbody>
</table>
