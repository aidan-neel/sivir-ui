<script lang="ts">
    import { ScrollArea } from '@sivir-ui/svelte/components/scroll-area';
    import * as Tabs from '@sivir-ui/svelte/components/tabs';
    import CrmClosing from './crm-closing.svelte';
    import CrmHeader from './crm-header.svelte';
    import CrmPerformance from './crm-performance.svelte';
    import CrmPipeline from './crm-pipeline.svelte';
    import { getCrm } from './crm-state.svelte.js';
    import CrmTasks from './crm-tasks.svelte';

    const crm = getCrm();
</script>

<CrmHeader title="Overview">
    <div role="group" aria-label="Period">
        <Tabs.Root bind:value={crm.range} variant="ghost">
            <Tabs.List>
                <Tabs.Trigger value="6">6 months</Tabs.Trigger>
                <Tabs.Trigger value="12">12 months</Tabs.Trigger>
            </Tabs.List>
        </Tabs.Root>
    </div>
</CrmHeader>
<ScrollArea class="min-h-0 flex-1" showCues={false}>
    <div class="@container flex flex-col gap-8 px-4 pt-1 pb-40 sm:px-5 sm:pb-24">
        <CrmPerformance />
        <div class="grid gap-x-10 gap-y-8 @3xl:grid-cols-3">
            <CrmPipeline />
            <CrmClosing />
            <CrmTasks />
        </div>
    </div>
</ScrollArea>
