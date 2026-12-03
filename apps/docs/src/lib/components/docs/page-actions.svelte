<script lang="ts" module>
    export type PageActionsSection = 'breadcrumbs' | 'actions';
</script>

<script lang="ts">
    import AccessibilityIcon from '@hugeicons/core-free-icons/AccessibilityIcon';
    import ChevronRightIcon from '@hugeicons/core-free-icons/ChevronRightIcon';
    import FileCodeIcon from '@hugeicons/core-free-icons/FileCodeIcon';
    import MessageSquareWarningIcon from '@hugeicons/core-free-icons/MessageSquareWarningIcon';
    import { Badge } from '@sivir-ui/svelte/components/badge';
    import * as Breadcrumb from '@sivir-ui/svelte/components/breadcrumb';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { resolve } from '$app/paths';

    let {
        title,
        source,
        ariaUrl,
        section
    }: {
        title: string;
        source?: string;
        ariaUrl?: string;
        section: PageActionsSection;
    } = $props();

    const issueUrl = $derived(
        `https://github.com/aidan-neel/sivir-ui/issues/new?title=${encodeURIComponent(`[${title}] `)}`
    );
</script>

{#if section === 'breadcrumbs'}
    <div class="flex flex-col gap-1 pb-6">
        <Breadcrumb.Root>
            <Breadcrumb.Item href={resolve('/docs/introduction')}>Docs</Breadcrumb.Item>
            <Icon
                icon={ChevronRightIcon}
                size={14}
                class="text-foreground-muted"
                aria-hidden="true"
            />
            <Breadcrumb.Item href={resolve('/docs/components')}>Components</Breadcrumb.Item>
            <Icon
                icon={ChevronRightIcon}
                size={14}
                class="text-foreground-muted"
                aria-hidden="true"
            />
            <Breadcrumb.Item>{title}</Breadcrumb.Item>
        </Breadcrumb.Root>
    </div>
{:else}
    <div class="flex flex-row flex-wrap items-center gap-2 pt-1 pb-6">
        {#if source}
            <Badge variant="outline" href={source} icon={FileCodeIcon} class="gap-1.5 text-xs"
                >Source</Badge
            >
        {/if}
        {#if ariaUrl}
            <Badge
                variant="outline"
                href={ariaUrl}
                icon={AccessibilityIcon}
                class="gap-1.5 text-xs"
            >
                WAI-ARIA
            </Badge>
        {/if}
        <Badge
            variant="outline"
            href={issueUrl}
            icon={MessageSquareWarningIcon}
            class="gap-1.5 text-xs"
        >
            Report issue
        </Badge>
    </div>
{/if}
