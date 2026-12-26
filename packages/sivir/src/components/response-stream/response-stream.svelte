<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { onDestroy, untrack } from 'svelte';
    import type { ResponseStreamProps } from '.';

    type Segment = {
        id: number;
        start: number;
        end: number;
        born: number;
        fade: number;
    };

    type Piece =
        | {
              key: string;
              kind: 'caret';
          }
        | {
              key: string;
              kind: 'settled';
              text: string;
          }
        | {
              key: string;
              kind: 'fresh';
              text: string;
              fade: number;
          };

    const tailLength = 54;
    const shortestFade = 240;
    const longestFade = 900;
    const maxFrameGap = 64;
    const catchUpFactor = 3;

    let {
        textStream,
        streaming = false,
        speed = 20,
        characterChunkSize,
        onComplete,
        onError,
        as = 'span',
        class: className,
        ...rest
    }: ResponseStreamProps = $props();

    let shown = $state('');
    let segments = $state<Segment[]>([]);
    let sourceDone = $state(false);
    let isComplete = $state(false);
    let target = '';
    let kind: 'static' | 'live' | 'async' | undefined;
    let currentAsync: AsyncIterable<string> | undefined;
    let abortController: AbortController | undefined;
    let frame: number | undefined;
    let lastFrame = 0;
    let budget = 0;
    let nextSegmentId = 0;

    const isWaiting = $derived(shown.length === 0 && !sourceDone);
    const pieces = $derived.by((): Piece[] => {
        if (isWaiting) {
            return [
                {
                    key: 'caret',
                    kind: 'caret'
                }
            ];
        }

        const settled: Piece = {
            key: 'settled',
            kind: 'settled',
            text: shown.slice(0, segments[0]?.start ?? shown.length)
        };
        const fresh = segments.map((segment): Piece => {
            return {
                key: `fresh-${segment.id}`,
                kind: 'fresh',
                text: shown.slice(segment.start, segment.end),
                fade: segment.fade
            };
        });

        return [settled, ...fresh];
    });
    const streamState = $derived.by(() => {
        if (isWaiting) {
            return 'waiting';
        }
        if (isComplete) {
            return 'complete';
        }
        return 'streaming';
    });

    function prefersReducedMotion() {
        return (
            typeof window === 'undefined' ||
            typeof window.requestAnimationFrame !== 'function' ||
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
        );
    }

    function baseRate() {
        const clamped = Math.min(100, Math.max(1, speed));

        return 12 + clamped * 2.4;
    }

    function stopFrame() {
        if (frame !== undefined) {
            cancelAnimationFrame(frame);
        }
        frame = undefined;
        lastFrame = 0;
        budget = 0;
    }

    function reset() {
        stopFrame();
        abortController?.abort();
        abortController = undefined;
        currentAsync = undefined;
        target = '';
        shown = '';
        segments = [];
        sourceDone = false;
        isComplete = false;
    }

    function maybeComplete() {
        if (isComplete || !sourceDone || shown !== target) {
            return;
        }
        isComplete = true;
        onComplete?.();
    }

    function snap(text: string) {
        stopFrame();
        target = text;
        shown = text;
        segments = [];
    }

    function currentRate(backlog: number) {
        return kind === 'static' ? baseRate() : Math.max(baseRate(), backlog * catchUpFactor);
    }

    function wordEnd(from: number) {
        const word = /\s*\S{1,16}/uy;
        word.lastIndex = from;

        return word.test(target) ? word.lastIndex : target.length;
    }

    function nextEnd(elapsed: number, rate: number) {
        const start = shown.length;
        budget += (elapsed / 1000) * rate;

        const whole = Math.floor(budget);
        if (whole < 1) {
            return start;
        }

        const limit = start + Math.max(whole, characterChunkSize ?? 1);
        let end = start;
        let next = wordEnd(start);

        if (characterChunkSize !== undefined) {
            end = next;
            next = wordEnd(end);
        }
        while (end < target.length && next <= limit) {
            end = next;
            next = wordEnd(end);
        }
        budget = Math.max(0, budget - (end - start));

        return end;
    }

    function reveal(now: number, elapsed: number) {
        const start = shown.length;
        const rate = currentRate(target.length - start);
        const end = nextEnd(elapsed, rate);

        if (end === start) {
            return;
        }
        shown = target.slice(0, end);
        segments.push({
            id: nextSegmentId++,
            start,
            end,
            born: now,
            fade: Math.min(longestFade, Math.max(shortestFade, (tailLength / rate) * 1000))
        });
    }

    function tick(now: number) {
        frame = undefined;
        const elapsed = lastFrame ? Math.min(maxFrameGap, now - lastFrame) : 16;
        lastFrame = now;

        if (target.length > shown.length) {
            reveal(now, elapsed);
        } else {
            budget = 0;
        }

        const firstLive = segments.findIndex((segment) => {
            return now - segment.born < segment.fade;
        });
        if (firstLive === -1) {
            segments = [];
        } else if (firstLive > 0) {
            segments = segments.slice(firstLive);
        }

        if (target.length > shown.length || segments.length > 0) {
            frame = requestAnimationFrame(tick);
        } else {
            lastFrame = 0;
        }
        maybeComplete();
    }

    function schedule() {
        if (prefersReducedMotion()) {
            snap(target);
            maybeComplete();
            return;
        }
        if (frame === undefined) {
            frame = requestAnimationFrame(tick);
        }
    }

    async function consume(stream: AsyncIterable<string>) {
        const controller = new AbortController();
        abortController = controller;

        try {
            for await (const chunk of stream) {
                if (controller.signal.aborted) {
                    return;
                }
                target += chunk;
                schedule();
            }
        } catch (error) {
            if (controller.signal.aborted) {
                return;
            }
            onError?.(error);

            return;
        }

        if (controller.signal.aborted) {
            return;
        }
        sourceDone = true;
        schedule();
    }

    function syncAsync(stream: AsyncIterable<string>) {
        if (kind === 'async' && currentAsync === stream) {
            return;
        }
        reset();
        kind = 'async';
        currentAsync = stream;
        consume(stream);
    }

    function syncLive(text: string) {
        if (kind !== 'live') {
            reset();
            kind = 'live';
        }
        if (!text.startsWith(shown)) {
            snap(text);
        }
        target = text;
        sourceDone = false;
        isComplete = false;
        schedule();
    }

    function syncStatic(text: string) {
        if (kind === 'live' && text.startsWith(shown)) {
            target = text;
            sourceDone = true;
            schedule();
            return;
        }
        if (kind === 'static' && target === text) {
            return;
        }
        reset();
        kind = 'static';
        target = text;
        sourceDone = true;
        schedule();
    }

    $effect(() => {
        const source = textStream;
        const live = streaming;

        untrack(() => {
            if (typeof source !== 'string') {
                syncAsync(source);
                return;
            }
            if (live) {
                syncLive(source);
                return;
            }
            syncStatic(source);
        });
    });

    onDestroy(() => {
        stopFrame();
        abortController?.abort();
    });
</script>

<svelte:element
    this={as}
    {...rest}
    data-ui="response-stream"
    data-state={streamState}
    aria-live="polite"
    aria-busy={!isComplete}
    class={cn(
        className,
        'block font-[var(--font-weight-body)] whitespace-pre-wrap text-[length:var(--font-size-body)] leading-body text-foreground'
    )}
>
    {#each pieces as piece (piece.key)}
        {#if piece.kind === 'caret'}
            <span
                aria-hidden="true"
                data-ui="response-stream-caret"
                class="sivir-response-stream-caret inline-block h-2.5 w-7 rounded-full bg-linear-to-r from-foreground-muted to-transparent align-middle"
            ></span>
        {:else if piece.kind === 'fresh'}
            <span class="sivir-response-stream-fresh" style:animation-duration={`${piece.fade}ms`}
                >{piece.text}</span
            >
        {:else}
            <span>{piece.text}</span>
        {/if}
    {/each}
</svelte:element>

<style>
    .sivir-response-stream-fresh {
        animation: sivir-response-stream-fresh 900ms linear both;
    }

    .sivir-response-stream-caret {
        animation: sivir-response-stream-caret 1.6s ease-in-out infinite;
    }

    @keyframes sivir-response-stream-fresh {
        from {
            opacity: 0;
        }
    }

    @keyframes sivir-response-stream-caret {
        0%,
        100% {
            opacity: 0.35;
        }
        50% {
            opacity: 0.8;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .sivir-response-stream-fresh {
            animation: none;
        }

        .sivir-response-stream-caret {
            animation: none;
            opacity: 0.6;
        }
    }
</style>
