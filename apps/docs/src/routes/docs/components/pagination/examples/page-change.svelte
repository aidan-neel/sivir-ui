<script lang="ts">
    import { Pagination } from '@sivir-ui/svelte/components/pagination';

    const PAGE_SIZE = 25;
    const TOTAL_ITEMS = 240;

    let page = $state(1);
    const first = $derived((page - 1) * PAGE_SIZE + 1);
    const last = $derived(Math.min(page * PAGE_SIZE, TOTAL_ITEMS));
</script>

<div class="flex flex-col items-center gap-3">
    <Pagination bind:page total={Math.ceil(TOTAL_ITEMS / PAGE_SIZE)} />
    <p class="text-sm text-foreground-muted tabular-nums" role="status">
        Showing {first}–{last}
        of {TOTAL_ITEMS} results
    </p>
</div>
