<script lang="ts">
    import ChevronRightIcon from '@hugeicons/core-free-icons/ChevronRightIcon';
    import Home01Icon from '@hugeicons/core-free-icons/Home01Icon';
    import * as Breadcrumb from '@sivir-ui/svelte/components/breadcrumb';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<div class="flex items-center justify-center">
    <Breadcrumb.Root>
        <Breadcrumb.Item href="/">
            <Icon icon={Home01Icon} size={13} />
            <span class="sr-only">Home</span>
        </Breadcrumb.Item>
        <Breadcrumb.Separator><Icon icon={ChevronRightIcon} size={12} /></Breadcrumb.Separator>
        <Breadcrumb.Item href="/docs">Docs</Breadcrumb.Item>
        <Breadcrumb.Separator><Icon icon={ChevronRightIcon} size={12} /></Breadcrumb.Separator>
        <Breadcrumb.Item href="/docs/components">Components</Breadcrumb.Item>
    </Breadcrumb.Root>
</div>
