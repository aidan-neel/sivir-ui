<script lang="ts">
    import Check from '@lucide/svelte/icons/check';
    import Copy from '@lucide/svelte/icons/copy';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { toast } from '@sivir-ui/svelte/components/toast';
    import { onDestroy } from 'svelte';

    let { href }: { href: string } = $props();

    const COPIED_MS = 2000;

    let copied = $state(false);
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function readMarkdown() {
        const response = await fetch(href);

        if (!response.ok) {
            throw new Error(`Markdown request failed with ${response.status}`);
        }

        return new Blob([await response.text()], { type: 'text/plain' });
    }

    async function copy() {
        try {
            // Safari only allows the write while the click is active, so the
            // clipboard item takes the pending request instead of its result.
            await navigator.clipboard.write([new ClipboardItem({ 'text/plain': readMarkdown() })]);
        } catch {
            toast.error("Couldn't copy this page. Try again.");
            return;
        }

        copied = true;
        clearTimeout(timer);
        timer = setTimeout(() => {
            copied = false;
        }, COPIED_MS);
    }

    onDestroy(() => {
        clearTimeout(timer);
    });
</script>

<Button
    variant="ghost"
    aria-label="Copy Markdown"
    class="gap-2 max-sm:size-10 max-sm:px-0"
    onclick={copy}
>
    {#if copied}
        <Check size={16} aria-hidden="true" class="text-[var(--color-success)]" />
    {:else}
        <Copy size={16} aria-hidden="true" />
    {/if}
    <span class="max-sm:hidden">Copy Markdown</span>
</Button>
<span role="status" class="sr-only">{copied ? 'Copied' : ''}</span>
