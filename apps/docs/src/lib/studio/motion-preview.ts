import { parseDurationMs, parsePxLength, parseScale } from '#lib/studio-advanced-tokens.js';
import type { TokenValues } from './token-values.svelte.js';

export type MotionKind = 'menu' | 'modal' | 'controls';

const PAUSE = 80;
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

function reducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function surfaceMotion(values: TokenValues, kind: 'menu' | 'modal') {
    const duration = kind === 'menu' ? 'panel' : 'modal';
    const px = (name: string) => parsePxLength(values.resolve(name), values.resolve);

    return {
        away: {
            opacity: parseScale(values.resolve(`--motion-${kind}-opacity-start`)),
            transform: `translate(${px(`--motion-${kind}-x`)}px, ${px(`--motion-${kind}-y`)}px) scale(${parseScale(values.resolve(`--motion-${kind}-scale-start`))})`,
            filter: `blur(${px(`--motion-${kind}-blur`)}px)`
        },
        enter: parseDurationMs(values.resolve(`--motion-duration-${duration}-in`)),
        exit: parseDurationMs(values.resolve(`--motion-duration-${duration}-out`))
    };
}

/** Closes the surface and opens it again with the draft's own timing. */
export async function playSurface(
    surface: HTMLElement,
    values: TokenValues,
    kind: 'menu' | 'modal'
) {
    if (reducedMotion()) {
        return;
    }

    const { away, enter, exit } = surfaceMotion(values, kind);
    const rest = {
        opacity: 1,
        transform: 'none',
        filter: 'blur(0px)'
    };

    for (const animation of surface.getAnimations()) {
        animation.cancel();
    }

    const closing = surface.animate([rest, { ...away, opacity: 0 }], {
        duration: exit,
        easing: EASE_OUT,
        fill: 'forwards'
    });

    try {
        await closing.finished;
        await surface.animate([{ opacity: 0 }, { opacity: 0 }], { duration: PAUSE }).finished;
    } catch {
        return;
    }

    closing.cancel();
    surface.animate([away, rest], {
        duration: enter,
        easing: EASE_OUT
    });
}
