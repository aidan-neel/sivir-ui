<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import type { Snippet } from 'svelte';

    let {
        id,
        title,
        children
    }: {
        id: string;
        title: string;
        children: Snippet;
    } = $props();
</script>

<section {id} class="flex scroll-mt-20 flex-col gap-4 [&>p]:my-0 [&>p]:max-w-[62ch]">
    <Typography.H2 class="docs-section-heading m-0 has-[+p]:-mb-2">{title}</Typography.H2>
    {@render children()}
</section>
