<script lang="ts">
    import * as Attachment from '@sivir-ui/svelte/components/attachment';

    let files = $state<File[]>([]);
</script>

<Attachment.Root
    bind:files
    accept="image/png,image/jpeg,.pdf"
    maxSize={5 * 1024 * 1024}
    class="group flex w-full max-w-xl flex-col gap-4"
>
    <div
        class="flex flex-col items-center gap-4 rounded-[var(--radius-lg)] border-[length:var(--border-size)] border-dashed border-border-strong px-6 py-10 text-center transition-colors group-data-[state=dragging]:border-primary group-data-[state=dragging]:bg-primary/5"
    >
        <p class="text-foreground-muted">PNG, JPG, or PDF up to 5 MB</p>
        <Attachment.Trigger variant="outline">Choose files</Attachment.Trigger>
    </div>
    <Attachment.List />
</Attachment.Root>
