<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Markdown } from '@sivir-ui/svelte/components/markdown';
    import { tick } from 'svelte';
    import type { ChangelogGroup } from '#lib/changelog.js';
    import { subheadingClass } from '../heading';

    let {
        group,
        releaseId,
        showAll = false
    }: {
        group: ChangelogGroup;
        releaseId: string;
        showAll?: boolean;
    } = $props();

    const PREVIEW_COUNT = 5;
    const MIN_HIDDEN = 3;

    let expanded = $state(false);
    let heading = $state<HTMLElement>();

    const restId = $derived(`${releaseId}-${group.type}-rest`);
    const previewCount = $derived.by(() => {
        if (group.type === 'docs') {
            return 0;
        }

        const hidden = group.notes.length - PREVIEW_COUNT;
        return hidden < MIN_HIDDEN ? group.notes.length : PREVIEW_COUNT;
    });
    const preview = $derived(group.notes.slice(0, previewCount));
    const rest = $derived(group.notes.slice(previewCount));
    const open = $derived(showAll || expanded);
    const showLabel = $derived.by(() => {
        if (open) {
            return 'Show fewer';
        }

        return preview.length ? `Show ${rest.length} more` : `Show ${rest.length}`;
    });

    function toMarkdown(notes: string[]) {
        return notes.map((note) => `- ${note}`).join('\n');
    }

    async function toggle() {
        expanded = !expanded;

        if (!expanded) {
            await tick();
            heading?.scrollIntoView({ block: 'nearest' });
        }
    }
</script>

{#snippet list(notes: string[])}
    <Markdown
        content={toMarkdown(notes)}
        class="[&_li]:max-w-[62ch] [&_li]:[font-weight:400] [&_li+li]:mt-1.5 [&_ul]:my-0"
    />
{/snippet}

<div class="flex flex-col items-start gap-2">
    <h3 bind:this={heading} class={[subheadingClass, 'scroll-mt-20']}>
        {group.title}
    </h3>
    {#if preview.length}
        {@render list(preview)}
    {/if}
    {#if rest.length}
        <div
            id={restId}
            hidden={open ? undefined : 'until-found'}
            onbeforematch={() => {
                expanded = true;
            }}
        >
            {@render list(rest)}
        </div>
        {#if !showAll}
            <Button
                variant="ghost"
                size="sm"
                class="-ms-2.5 text-foreground-muted hover:text-foreground"
                aria-expanded={open}
                aria-controls={restId}
                aria-label={`${showLabel} under ${group.title}`}
                onclick={toggle}
            >
                {showLabel}
            </Button>
        {/if}
    {/if}
</div>
