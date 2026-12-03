<script lang="ts">
    import AlertCircleIcon from '@hugeicons/core-free-icons/AlertCircleIcon';
    import CheckIcon from '@hugeicons/core-free-icons/CheckIcon';
    import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
    import { Badge } from '@sivir-ui/svelte/components/badge';
</script>

<div class="w-full max-w-md flex flex-col gap-3">
    <div class="flex items-center justify-between">
        <span class="text-sm">Backup complete</span>
        <Badge variant="success" icon={CheckIcon}>Done</Badge>
    </div>
    <div class="flex items-center justify-between">
        <span class="text-sm">Scheduled maintenance</span>
        <Badge variant="info" icon={Clock01Icon}>Scheduled</Badge>
    </div>
    <div class="flex items-center justify-between">
        <span class="text-sm">Critical issue</span>
        <Badge variant="error" icon={AlertCircleIcon}>Alert</Badge>
    </div>
</div>
