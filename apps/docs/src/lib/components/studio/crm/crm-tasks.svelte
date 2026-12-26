<script lang="ts">
    import { Checkbox } from '@sivir-ui/svelte/components/checkbox';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { formatDay } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';

    const crm = getCrm();
</script>

<section class="flex min-w-0 flex-col gap-2">
    <Typography.Title level={3}>Tasks</Typography.Title>
    <div class="flex flex-col">
        {#each crm.tasks as task (task.id)}
            <div class="flex h-11 items-center gap-3 [font-size:var(--font-size-body)]">
                <Checkbox
                    bind:checked={task.done}
                    label={task.title}
                    class={[
                        'min-w-0 flex-1 max-md:pt-4',
                        task.done && 'text-foreground-muted line-through'
                    ].filter(Boolean).join(' ')}
                />
                <span class="shrink-0 text-foreground-muted">{formatDay(task.due)}</span>
            </div>
        {/each}
    </div>
</section>
