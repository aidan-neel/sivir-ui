<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import type { Snippet } from 'svelte';
    import { subheadingClass } from './heading';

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

<div {id} class="mt-6 flex scroll-mt-20 flex-col gap-3.5 [&>p]:my-0 [&>p]:max-w-[62ch] [h2+&]:mt-0">
    <Typography.H3 class={`docs-subsection-heading has-[+p]:-mb-2.5 ${subheadingClass}`}>
        {title}
    </Typography.H3>
    {@render children()}
</div>
