<script lang="ts">
    import { Pagination } from '@sivir-ui/svelte/components/pagination';
    import type { PaginationSettings } from '../playground/playground';

    let {
        settings,
        page = $bindable()
    }: {
        settings: PaginationSettings;
        page: number;
    } = $props();
</script>

<Pagination bind:page total={Number(settings.total)} siblings={Number(settings.siblings)} />
