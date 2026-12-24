import { toggleMode } from 'mode-watcher';

/** Flips light and dark, crossfading the page where the browser can. */
export function switchMode() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !document.startViewTransition) {
        toggleMode();
        return;
    }

    document.startViewTransition(() => {
        toggleMode();
    });
}
