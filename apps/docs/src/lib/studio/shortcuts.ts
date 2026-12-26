const TYPING_SELECTOR = [
    'input:not([type="range"], [type="radio"], [type="checkbox"])',
    'textarea',
    'select',
    '[contenteditable="true"]',
    '[role="dialog"]'
].join(', ');
const LAYER_SELECTOR = '[role="dialog"], [role="listbox"], [role="menu"]';

export type StudioShortcut = 'undo' | 'redo' | 'search' | 'escape';

function startedIn(event: KeyboardEvent, selector: string) {
    return event.target instanceof Element && event.target.closest(selector) !== null;
}

/** Reads a Studio shortcut, leaving keys alone that a text field or an open layer needs. */
export function studioShortcut(event: KeyboardEvent): StudioShortcut | null {
    if (event.key === 'Escape') {
        return event.defaultPrevented || startedIn(event, LAYER_SELECTOR) ? null : 'escape';
    }

    if (!(event.metaKey || event.ctrlKey) || event.altKey) {
        return null;
    }

    const key = event.key.toLowerCase();

    if (key === 'k' && event.shiftKey) {
        return 'search';
    }

    if (startedIn(event, TYPING_SELECTOR)) {
        return null;
    }

    if (key === 'z') {
        return event.shiftKey ? 'redo' : 'undo';
    }

    return key === 'y' && !event.shiftKey ? 'redo' : null;
}
