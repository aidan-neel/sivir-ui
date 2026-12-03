<script lang="ts">
    import ArrowRight02Icon from '@hugeicons/core-free-icons/ArrowRight02Icon';
    import ExternalLinkIcon from '@hugeicons/core-free-icons/ExternalLinkIcon';
    import PlusIcon from '@hugeicons/core-free-icons/PlusIcon';
    import { Button, type ButtonStatus } from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { onDestroy } from 'svelte';
    import type { PlaygroundSettings } from './playground';

    let { example, variant, size }: PlaygroundSettings = $props();

    let status = $state<ButtonStatus>('idle');
    let timer: ReturnType<typeof setTimeout> | undefined;

    function publish() {
        if (status === 'loading') {
            return;
        }
        clearTimeout(timer);
        status = 'loading';
        timer = setTimeout(() => {
            status = 'success';
            timer = setTimeout(() => {
                status = 'idle';
            }, 1200);
        }, 1100);
    }

    onDestroy(() => {
        clearTimeout(timer);
    });
</script>

{#if example === 'leading'}
    <Button {variant} {size}>
        <Icon icon={PlusIcon} size={14} />
        New project
    </Button>
{:else if example === 'trailing'}
    <Button {variant} {size}>
        Continue
        <Icon icon={ArrowRight02Icon} size={14} />
    </Button>
{:else if example === 'status'}
    <Button
        {status}
        {variant}
        {size}
        loadingLabel="Publishing…"
        successLabel="Published"
        onclick={publish}
    >
        Publish
    </Button>
{:else if example === 'link'}
    <Button href="/docs" {variant} {size}>
        <Icon icon={ExternalLinkIcon} size={13} />
        Open docs
    </Button>
{:else if example === 'disabled'}
    <Button {variant} {size} disabled>Get started</Button>
{:else}
    <Button {variant} {size}>Get started</Button>
{/if}
