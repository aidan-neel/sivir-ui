<script lang="ts">
    import type { Snippet } from 'svelte';

    let {
        number,
        title,
        children
    }: {
        number: number;
        title: string;
        children: Snippet;
    } = $props();
</script>

<li
    class="grid grid-cols-[20px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[24px_minmax(0,1fr)] sm:gap-x-4"
>
    <span
        aria-hidden="true"
        class="text-[15px] leading-6 [font-weight:500] tabular-nums text-foreground-muted"
        >{number}</span
    >
    <div class="flex min-w-0 flex-col gap-3">
        <h3 class="m-0 text-[15px] leading-6 [font-weight:600] text-foreground">{title}</h3>
        {@render children()}
    </div>
</li>
