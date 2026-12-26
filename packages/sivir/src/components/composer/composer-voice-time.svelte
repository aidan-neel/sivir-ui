<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerVoiceTimeProps } from '.';
    import { getComposerVoiceContext } from './context.svelte';

    let { children, class: className, ...rest }: ComposerVoiceTimeProps = $props();
    const voice = getComposerVoiceContext();
    const clock = $derived(
        `${Math.floor(voice.seconds / 60)}:${String(voice.seconds % 60).padStart(2, '0')}`
    );
</script>

{#if voice.status !== 'error'}
    <span
        {...rest}
        role="timer"
        data-ui="composer-voice-time"
        class={cn(
            className,
            'shrink-0 text-[length:var(--font-size-label)] text-foreground-muted tabular-nums'
        )}
    >
        {#if children}
            {@render children(voice.seconds)}
        {:else}
            {clock}
        {/if}
    </span>
{/if}
