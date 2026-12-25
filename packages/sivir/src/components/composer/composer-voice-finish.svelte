<script lang="ts">
    import Check from '@lucide/svelte/icons/check';
    import LoaderCircle from '@lucide/svelte/icons/loader-circle';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerVoiceFinishProps } from '.';
    import { getComposerVoiceContext } from './context.svelte';

    let { children, class: className, ...rest }: ComposerVoiceFinishProps = $props();
    const voice = getComposerVoiceContext();
    const finishing = $derived(voice.status === 'finishing');
    const retrying = $derived(voice.status === 'error');
</script>

<Button
    size={children || retrying ? 'md' : 'icon'}
    variant={voice.status === 'listening' ? 'primary' : 'secondary'}
    aria-label={children || retrying ? undefined : finishing ? voice.finishingLabel : voice.finishLabel}
    aria-busy={finishing}
    disabled={voice.status === 'starting' || finishing}
    {...rest}
    type="button"
    data-ui="composer-voice-finish"
    data-state={voice.status}
    class={cn(
        className,
        'shrink-0 rounded-[var(--radius-md)]',
        !retrying && 'disabled:text-foreground-muted disabled:opacity-100'
    )}
    onclick={voice.finish}
>
    {#if children}
        {@render children()}
    {:else if retrying}
        {voice.retryLabel}
    {:else if finishing}
        <LoaderCircle size={16} aria-hidden="true" class="motion-safe:animate-spin" />
    {:else}
        <Check size={17} aria-hidden="true" />
    {/if}
</Button>
