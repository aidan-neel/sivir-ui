<script lang="ts">
    import type { Snippet } from 'svelte';
    import { getComponentDocMeta, isComponentSlug } from '#lib/component-docs.js';
    import { Anatomy, APIReference } from '#lib/components/docs/index.js';
    import { page } from '$app/state';

    let { children }: { children: Snippet } = $props();
    const slug = $derived(page.url.pathname.split('/').at(-1) ?? '');
    const meta = $derived(isComponentSlug(slug) ? getComponentDocMeta(slug) : undefined);
</script>

{@render children?.()}

{#if meta}
    <div class="mt-16 flex flex-col gap-16">
        {#if meta.api.length > 1}
            <Anatomy parts={meta.anatomy} />
        {/if}
        <APIReference parts={meta.api} />
    </div>
{/if}
