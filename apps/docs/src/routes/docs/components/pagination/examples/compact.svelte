<script lang="ts">
    import { Pagination } from '@sivir-ui/svelte/components/pagination';

    let page = $state(6);
</script>

<Pagination bind:page total={12} siblings={0} />
