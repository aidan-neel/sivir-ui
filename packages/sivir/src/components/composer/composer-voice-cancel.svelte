<script lang="ts">
    import X from '@lucide/svelte/icons/x';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerVoiceCancelProps } from '.';
    import { getComposerVoiceContext } from './context.svelte';

    let { children, class: className, ...rest }: ComposerVoiceCancelProps = $props();
    const voice = getComposerVoiceContext();
</script>

<Button
    size={children ? 'md' : 'icon'}
    variant="ghost"
    aria-label={children ? undefined : voice.cancelLabel}
    {...rest}
    type="button"
    data-ui="composer-voice-cancel"
    class={cn(className, 'shrink-0 text-foreground-muted hover:text-foreground')}
    onclick={voice.cancel}
>
    {#if children}
        {@render children()}
    {:else}
        <X size={17} aria-hidden="true" />
    {/if}
</Button>
