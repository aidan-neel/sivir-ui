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
    <Anatomy items={meta.anatomy} />
    <APIReference parts={meta.api} />
{/if}
