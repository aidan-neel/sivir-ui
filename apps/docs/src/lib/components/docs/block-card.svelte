<script lang="ts">
    import type { Block } from '#lib/blocks.js';
    import { resolve } from '$app/paths';

    let { block }: { block: Block } = $props();
</script>

<a
    href={resolve(`/docs/blocks/${block.slug}` as '/docs/blocks/login')}
    class="group flex flex-col gap-3 rounded-[var(--radius-xl)] no-underline focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
>
    <span
        class="relative block aspect-[16/10] overflow-hidden rounded-[var(--radius-xl)] border-[length:var(--border-size)] border-border bg-background transition-colors [transition-duration:var(--motion-duration-hover)] group-hover:border-foreground-muted/50 motion-reduce:transition-none"
    >
        <iframe
            src={`${resolve('/blocks/[block]', { block: block.slug })}?still`}
            title={`${block.title} block`}
            inert
            tabindex="-1"
            aria-hidden="true"
            loading="lazy"
            class="pointer-events-none absolute top-0 left-0 h-[250%] w-[250%] origin-top-left scale-40 border-0"
        ></iframe>
    </span>
    <span class="flex flex-col gap-1">
        <span class="text-sm font-label text-foreground">{block.title}</span>
        <span class="text-sm leading-body text-pretty text-foreground-muted">
            {block.description}
        </span>
    </span>
</a>
