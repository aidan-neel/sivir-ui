import { getCssDuration, themedSlide } from '@sivir-ui/svelte/transition';
import { cubicOut } from 'svelte/easing';
import type { TransitionConfig } from 'svelte/transition';

export function blockIn(node: Element): TransitionConfig {
    const slide = themedSlide(node, {
        durationVar: '--motion-duration-panel'
    });

    return {
        duration: getCssDuration(node, '--motion-duration-panel', 180) * 2,
        easing: cubicOut,
        css: (t, u) => {
            const geometry = slide.css?.(t, u) ?? '';

            return `${geometry} opacity: ${t}; filter: blur(${u * 3}px); transform: translateY(${u * 4}px);`;
        }
    };
}
