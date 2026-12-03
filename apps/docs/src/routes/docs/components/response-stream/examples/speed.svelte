<script lang="ts">
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';

    const text = 'Draft saved. Your changes are visible to everyone with access to this page.';
</script>

<div class="grid gap-6 sm:grid-cols-2">
    <div class="flex flex-col gap-2">
        <span class="text-xs text-foreground-muted">Speed 10</span>
        <ResponseStream textStream={text} speed={10} />
    </div>
    <div class="flex flex-col gap-2">
        <span class="text-xs text-foreground-muted">Speed 80</span>
        <ResponseStream textStream={text} speed={80} />
    </div>
</div>
