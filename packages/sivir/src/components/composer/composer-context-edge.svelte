<script lang="ts">
    import { flushSync } from 'svelte';
    import type { ComposerUsageController } from './context.svelte';
    import { formatTokens } from './tokens';

    let { usage }: { usage: ComposerUsageController } = $props();

    const FOCUSABLE = 'button:not(:disabled), a[href], [tabindex="0"]';
    const label = $derived(
        usage.compacting
            ? 'Context, compacting'
            : `Context, ${formatTokens(usage.used)} of ${formatTokens(usage.limit)} used`
    );
    const restingColor = $derived(
        usage.nearlyFull && !usage.compacting
            ? 'var(--color-warning)'
            : 'color-mix(in srgb, var(--color-foreground) 75%, var(--color-card))'
    );

    function register(node: HTMLElement) {
        usage.reveal.edge = node;

        return () => {
            usage.reveal.edge = undefined;
        };
    }

    function clip(start: number, end: number, last: boolean) {
        const gap = last ? '0px' : usage.reveal.revealed ? '3px' : '-0.5px';

        return `inset(0 calc(${100 - end}% + ${gap}) 0 ${start}%)`;
    }

    function open(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
        event.currentTarget.focus();
        usage.reveal.pin();
    }

    /** Settings hidden behind the panel must be visible again before the browser moves focus. */
    function handleKeydown(event: KeyboardEvent) {
        if (
            event.key === 'Tab' &&
            !event.shiftKey &&
            !usage.reveal.panel?.querySelector(FOCUSABLE)
        ) {
            flushSync(usage.reveal.close);
        }
        if (event.key === 'Escape' && usage.reveal.revealed) {
            event.preventDefault();
            event.stopPropagation();
            usage.reveal.close();
        }
    }
</script>

<div
    aria-hidden="true"
    data-ui="composer-context-edge"
    class="pointer-events-none absolute -inset-[var(--border-size)] rounded-[inherit]"
>
    {#each usage.spans as span, index (index)}
        <span
            style:clip-path={clip(span.start, span.end, index === usage.spans.length - 1)}
            style:border-bottom-color={usage.reveal.revealed ? span.color : restingColor}
            class="absolute inset-0 rounded-[inherit] border-b-2 transition-[clip-path,border-color] [transition-duration:var(--motion-duration-gauge),var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none"
        ></span>
    {/each}
</div>
<button
    {@attach register}
    type="button"
    aria-label={label}
    aria-expanded={usage.reveal.revealed}
    data-ui="composer-context-edge-trigger"
    class="absolute inset-x-0 -bottom-1.5 h-4 cursor-pointer touch-manipulation outline-none"
    onpointermove={(event) => {
        if (event.pointerType === 'mouse') {
            usage.reveal.rest(event);
        }
    }}
    onpointerleave={() => usage.reveal.cancelRest()}
    onfocus={(event) => usage.reveal.focus(event.currentTarget)}
    onblur={(event) => usage.reveal.blur(event.relatedTarget)}
    onclick={open}
    onkeydown={handleKeydown}
></button>
