<script lang="ts">
    import ChevronRightIcon from '@hugeicons/core-free-icons/ChevronRightIcon';
    import * as Breadcrumb from '@sivir-ui/svelte/components/breadcrumb';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<div class="flex flex-col gap-6">
    <div class="flex items-center justify-center">
        <Breadcrumb.Root>
            <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
            <Breadcrumb.Separator><Icon icon={ChevronRightIcon} size={12} /></Breadcrumb.Separator>
            <Breadcrumb.Item>Settings</Breadcrumb.Item>
        </Breadcrumb.Root>
    </div>
    <div class="flex items-center justify-center">
        <Breadcrumb.Root>
            <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
            <Breadcrumb.Separator>/</Breadcrumb.Separator>
            <Breadcrumb.Item>Settings</Breadcrumb.Item>
        </Breadcrumb.Root>
    </div>
</div>
