import { inertOutside, pushEscapeLayer } from '@sivir-ui/svelte/utils';
import { tick } from 'svelte';
import './preview-fullscreen.css';

type MorphDirection = 'open' | 'close';

type PreviewFullscreenOptions = {
    /** The demo itself when it fills the screen. Otherwise the whole surface grows around it. */
    demo: () => HTMLElement | undefined;
    /** Corner radii of the growing element while it sits in its card. */
    radius: () => string;
    /** Runs when a demo still has a dialog open after the preview returns to its card. */
    onStuckModal: () => void;
};

const DURATION = {
    open: 440,
    close: 340
} satisfies Record<MorphDirection, number>;
const EASING = 'cubic-bezier(0.32, 0.72, 0, 1)';
const HURRY_RATE = 3;

function hasOpenModal() {
    return document.querySelector('[data-overlay-root] [aria-modal="true"]') !== null;
}

function dismissDemoModal() {
    document.dispatchEvent(
        new KeyboardEvent('keydown', {
            key: 'Escape',
            bubbles: true,
            cancelable: true
        })
    );
}

function morphAnimations() {
    return document.getAnimations().filter((animation) => {
        const { effect } = animation;

        return (
            effect instanceof KeyframeEffect &&
            effect.pseudoElement?.startsWith('::view-transition') === true
        );
    });
}

/** Moves a preview between its card and the whole screen as one browser-composited morph. */
export class PreviewFullscreen {
    active = $state(false);
    slotHeight = $state<number>();
    surface = $state<HTMLElement>();
    chrome = $state<HTMLElement>();
    trigger = $state<HTMLButtonElement | HTMLAnchorElement>();
    closeButton = $state<HTMLButtonElement | HTMLAnchorElement>();

    #options: PreviewFullscreenOptions;
    #moving = false;
    #closeRequested = false;
    #releaseEscape: (() => void) | undefined;
    #releaseInert: (() => void) | undefined;

    constructor(options: PreviewFullscreenOptions) {
        this.#options = options;
    }

    open = async () => {
        if (!this.surface || this.active || this.#moving) {
            return;
        }

        this.#closeRequested = false;
        this.slotHeight = this.surface.getBoundingClientRect().height;
        await this.#morph('open', async () => {
            this.active = true;
            await tick();
            this.#releaseEscape = pushEscapeLayer(this.close, this.surface, -1);
            this.closeButton?.focus({ preventScroll: true });
        });

        if (!this.surface) {
            return;
        }
        this.#isolate();

        if (this.#closeRequested) {
            await this.close();
        }
    };

    close = async () => {
        if (!this.active) {
            return;
        }

        if (this.#moving) {
            this.#closeRequested = true;
            for (const animation of morphAnimations()) {
                animation.updatePlaybackRate(HURRY_RATE);
            }
            return;
        }

        this.#releaseEscape?.();
        this.#releaseEscape = undefined;
        if (hasOpenModal()) {
            dismissDemoModal();
        }

        await this.#morph('close', async () => {
            this.active = false;
            this.slotHeight = undefined;
            await tick();
            this.trigger?.focus({ preventScroll: true });
        });
        this.destroy();

        if (hasOpenModal()) {
            this.#options.onStuckModal();
        }
    };

    destroy = () => {
        this.#releaseEscape?.();
        this.#releaseInert?.();
        this.#releaseEscape = undefined;
        this.#releaseInert = undefined;
    };

    #isolate() {
        const roots = [this.surface, this.closeButton].filter((element) => {
            return element !== undefined;
        });

        this.#releaseInert = inertOutside(roots);
    }

    async #morph(direction: MorphDirection, change: () => Promise<void>) {
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduced || !document.startViewTransition) {
            await change();
            return;
        }

        const named = new Set<HTMLElement>();
        const name = (element: HTMLElement | undefined, value: string) => {
            if (element) {
                named.add(element);
                element.style.setProperty('view-transition-name', value);
            }
        };
        const demo = this.#options.demo();
        const subject = demo ? 'preview-demo' : 'preview-surface';
        const nameParts = () => {
            name(demo ?? this.surface, subject);
            name(this.chrome, 'preview-chrome');
            name(this.closeButton, 'preview-close');
        };
        const radius = this.#options.radius();

        this.#moving = true;
        nameParts();

        const transition = document.startViewTransition(async () => {
            await change();
            nameParts();
        });

        let frame: Animation | undefined;

        transition.ready
            .then(() => {
                frame = this.#shape(direction, subject, radius);
            })
            .catch(() => undefined);
        await transition.finished.catch(() => undefined);
        frame?.cancel();

        for (const element of named) {
            element.style.removeProperty('view-transition-name');
        }
        this.#moving = false;
    }

    /** Styles the running morph directly, since a variable on the root would restyle the page. */
    #shape(direction: MorphDirection, subject: string, radius: string): Animation {
        const duration = DURATION[direction];
        const group = `::view-transition-group(${subject})`;
        const framed = {
            borderRadius: radius,
            boxShadow: '0 0 0 var(--border-size) var(--color-border)'
        };
        const bare = {
            borderRadius: '0',
            boxShadow: '0 0 0 var(--border-size) transparent'
        };

        for (const { effect } of morphAnimations()) {
            if (effect instanceof KeyframeEffect && effect.pseudoElement === group) {
                effect.updateTiming({ duration });
            }
        }

        const keyframes = direction === 'open' ? [framed, bare] : [bare, framed];

        return document.documentElement.animate(keyframes, {
            duration,
            easing: EASING,
            fill: 'both',
            pseudoElement: `::view-transition-image-pair(${subject})`
        });
    }
}
