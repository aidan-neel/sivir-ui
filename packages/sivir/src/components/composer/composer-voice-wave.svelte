<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerVoiceWaveProps } from '.';
    import { getComposerContext, getComposerVoiceContext } from './context.svelte';
    import { createSampler, drawWaveform, waveformCapacity } from './waveform';

    let { class: className, ...rest }: ComposerVoiceWaveProps = $props();

    const RESTING_GAIN = 0.35;
    const context = getComposerContext();
    const voice = getComposerVoiceContext();
    const sampler = createSampler();
    let gain = 1;

    const showsError = $derived(voice.status === 'error' && context.value !== '');

    function draw(canvas: HTMLCanvasElement, progress = sampler.progress) {
        drawWaveform(canvas, {
            samples: sampler.samples,
            progress,
            gain,
            color: getComputedStyle(canvas).color
        });
    }

    $effect(() => {
        sampler.hear(voice.level);
    });

    function animate(canvas: HTMLCanvasElement) {
        const status = voice.status;
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const observer = new ResizeObserver(() => {
            draw(canvas);
        });
        let frame: number | undefined;
        let last = performance.now();

        if (status === 'starting' || status === 'error') {
            sampler.reset();
        }

        function step(now: number) {
            const elapsed = now - last;
            const listening = voice.status === 'listening';
            const target = listening ? 1 : RESTING_GAIN;

            last = now;
            gain = still ? target : gain + (target - gain) * Math.min(elapsed / 120, 1);

            if (listening) {
                sampler.advance(elapsed, voice.level, waveformCapacity(canvas.clientWidth));
            }

            draw(canvas, still ? 1 : sampler.progress);

            if (listening || Math.abs(gain - target) > 0.01) {
                frame = requestAnimationFrame(step);
            }
        }

        observer.observe(canvas);

        if (status === 'listening' || status === 'finishing') {
            frame = requestAnimationFrame(step);
        } else {
            draw(canvas);
        }

        return () => {
            observer.disconnect();
            if (frame !== undefined) {
                cancelAnimationFrame(frame);
            }
        };
    }
</script>

{#if showsError}
    <div
        {...rest}
        data-ui="composer-voice-wave"
        class={cn(className, 'min-w-0 flex-1 truncate text-[length:var(--font-size-label)] text-error')}
    >
        {voice.message}
    </div>
{:else}
    <div
        {...rest}
        aria-hidden="true"
        data-ui="composer-voice-wave"
        data-state={voice.status}
        class={cn(
            className,
            'h-6 min-w-0 flex-1 text-foreground transition-opacity [transition-duration:var(--motion-duration-panel)] [mask-image:linear-gradient(to_right,transparent,black_12%)] motion-reduce:transition-none data-[state=error]:opacity-60 data-[state=finishing]:opacity-60 data-[state=starting]:opacity-60'
        )}
    >
        <canvas {@attach animate} class="block size-full"></canvas>
    </div>
{/if}
