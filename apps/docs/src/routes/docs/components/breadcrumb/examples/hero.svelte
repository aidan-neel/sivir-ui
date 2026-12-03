<script lang="ts">
    import ChevronRightIcon from '@hugeicons/core-free-icons/ChevronRightIcon';
    import * as Breadcrumb from '@sivir-ui/svelte/components/breadcrumb';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<div class="flex items-center justify-center">
    <Breadcrumb.Root>
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Separator><Icon icon={ChevronRightIcon} size={14} /></Breadcrumb.Separator>
        <Breadcrumb.Item href="/docs">Docs</Breadcrumb.Item>
        <Breadcrumb.Separator><Icon icon={ChevronRightIcon} size={14} /></Breadcrumb.Separator>
        <Breadcrumb.Item href="/docs/components/breadcrumb">Breadcrumb</Breadcrumb.Item>
    </Breadcrumb.Root>
</div>
