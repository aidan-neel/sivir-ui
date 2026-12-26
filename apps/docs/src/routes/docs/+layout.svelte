<script lang="ts">
    import type { Snippet } from 'svelte';
    import PageOutline from '#lib/components/docs/shell/page-outline.svelte';

    const { children }: { children: Snippet } = $props();

    let article = $state<HTMLElement>();
</script>

<div
    class="mx-auto flex w-full max-w-[760px] gap-[88px] px-3 pt-7 pb-32 sm:px-8 xl:box-content xl:max-w-[1028px]"
>
    <div bind:this={article} class="flex min-w-0 flex-1 flex-col">
        {@render children?.()}
    </div>
    <div
        class="sticky top-7 hidden max-h-[calc(100dvh-7rem)] w-[180px] shrink-0 self-start overflow-y-auto pt-1.5 xl:block"
    >
        <PageOutline {article} />
    </div>
</div>
