import { createContext } from 'svelte';

export type DockPanel = 'theme' | 'color' | 'type' | 'shape' | 'motion' | 'tokens';

/** Which drawer is open, and where the token list is scrolled to. */
export class DockState {
    /** The open drawer, or null when only the bar shows. */
    panel = $state<DockPanel | null>(null);
    /** The drawer to keep rendering while the dock closes around it. */
    shown = $state<DockPanel>('theme');
    tokenSection = $state('color');
    tokenQuery = $state('');
    /** Bumps when the filter should take focus. */
    filterRequest = $state(0);

    open(panel: DockPanel) {
        this.panel = panel;
        this.shown = panel;
    }

    close() {
        this.panel = null;
    }

    toggle(panel: DockPanel) {
        if (this.panel === panel) {
            this.close();
            return;
        }

        this.open(panel);
    }

    openTokens(section?: string) {
        this.tokenQuery = '';

        if (section) {
            this.tokenSection = section;
        }

        this.open('tokens');
    }

    searchTokens() {
        this.open('tokens');
        this.filterRequest += 1;
    }
}

export const [getDock, setDock] = createContext<DockState>();
