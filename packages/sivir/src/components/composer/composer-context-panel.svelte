<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { flushSync, untrack } from 'svelte';
    import Compact from './composer-context-compact.svelte';
    import Legend from './composer-context-legend.svelte';
    import Total from './composer-context-total.svelte';
    import { type ComposerUsageController, setComposerUsageContext } from './context.svelte';

    let { usage }: { usage: ComposerUsageController } = $props();

    setComposerUsageContext(untrack(() => usage));

    function register(node: HTMLElement) {
        usage.reveal.panel = node;

        return () => {
            usage.reveal.panel = undefined;
        };
    }

    /** Settings hidden behind the panel must be visible again before the browser moves focus. */
    function handleKeydown(event: KeyboardEvent) {
        if (event.key === 'Tab' && !event.shiftKey) {
            flushSync(usage.reveal.close);
        } else if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            usage.reveal.edge?.focus();
            usage.reveal.close();
        }
    }
</script>

<div
    {@attach register}
    role="group"
    aria-label="Context"
    data-ui="composer-context-panel"
    class={cn(
        '@container absolute inset-0 px-2.5 [transition-duration:var(--motion-duration-hover)] ease-[var(--ease-out)] motion-reduce:transition-none',
        usage.reveal.revealed ? 'visible opacity-100 transition-opacity' : 'invisible opacity-0 transition-[opacity,visibility]'
    )}
    onfocusin={(event) => usage.reveal.focus(event.target)}
    onfocusout={(event) => usage.reveal.blur(event.relatedTarget)}
    onkeydown={handleKeydown}
>
    <div class="flex h-full min-w-0 items-center gap-4">
        {#if usage.details}
            {@render usage.details()}
        {:else}
            <Legend
                orientation="horizontal"
                class="flex-1 overflow-x-auto [scrollbar-width:none] @max-lg:[mask-image:linear-gradient(to_left,transparent,black_12%)]"
            />
            <Total class="@max-lg:order-first" />
            <Compact class="h-7" />
        {/if}
    </div>
</div>
