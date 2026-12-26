import { getCssDuration } from '@sivir-ui/svelte/transition';
import { cubicOut } from 'svelte/easing';
import type { TransitionConfig } from 'svelte/transition';

export function chipIn(
    node: Element,
    {
        delay = 0
    }: {
        delay?: number;
    } = {}
): TransitionConfig {
    return {
        delay,
        duration: getCssDuration(node, '--motion-duration-panel', 180) * 2,
        easing: cubicOut,
        css: (t, u) => {
            return `opacity: ${t}; filter: blur(${u * 4}px); transform: translateY(${u * 3}px) scale(${0.92 + t * 0.08});`;
        }
    };
}

export function iconIn(node: Element): TransitionConfig {
    return {
        duration: getCssDuration(node, '--motion-duration-panel', 180),
        easing: cubicOut,
        css: (t, u) => {
            return `opacity: ${t}; transform: scale(${0.6 + t * 0.4}) rotate(${u * -45}deg);`;
        }
    };
}
