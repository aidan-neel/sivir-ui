import { createContext } from 'svelte';
import { SCOPED_STYLE_ID } from './scoped-theme';
import { allTokenRows, editableTokenNames, type TokenRow, tokenSections } from './token-rows';
import {
    buildTokenIndex,
    collectRuleInputs,
    elementsUsingToken,
    type TokenIndex,
    tokensForElement
} from './token-usage';
import type { TokenValues } from './token-values.svelte.js';

export type ElementTokenSection = {
    id: string;
    label: string;
    rows: TokenRow[];
};

export function elementName(element: Element): string {
    const ui = element.getAttribute('data-ui');

    if (!ui) {
        return element.tagName.toLowerCase();
    }

    const words = ui.replaceAll('-', ' ');

    return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Picks elements in the preview and lists the tokens each one is drawn with. */
export class ElementTokens {
    /** The preview, which picking and highlighting stay inside. */
    frame = $state<HTMLElement>();
    picking = $state(false);
    target = $state.raw<Element | null>(null);
    highlighted = $state.raw<Element[]>([]);

    #hovered = $state.raw<Element | null>(null);
    #values: TokenValues;
    #index: TokenIndex | null = null;
    #indexKey = '';

    readonly focus = $derived(this.target ?? (this.picking ? this.#hovered : null));
    readonly parent = $derived.by(() => {
        const parent = this.target?.parentElement;

        if (!parent || !this.frame || parent === this.frame) {
            return null;
        }

        return this.#componentRoot(parent);
    });
    readonly sections = $derived.by((): ElementTokenSection[] => {
        if (!this.target) {
            return [];
        }

        const used = tokensForElement(this.#currentIndex(), this.target);
        const placed = new Set<string>();
        const sections = tokenSections
            .map((section) => {
                const rows = section.groups
                    .flatMap((group) => group.rows)
                    .filter((row) => used.has(row.definition.name));

                for (const row of rows) {
                    placed.add(row.definition.name);
                }

                return {
                    id: section.id,
                    label: section.label,
                    rows
                };
            })
            .filter((section) => section.rows.length > 0);
        const others = allTokenRows.filter((row) => {
            return used.has(row.definition.name) && !placed.has(row.definition.name);
        });

        if (others.length === 0) {
            return sections;
        }

        return [
            ...sections,
            {
                id: 'other',
                label: 'Other',
                rows: others
            }
        ];
    });
    readonly changedRows = $derived(
        this.sections
            .flatMap((section) => section.rows)
            .filter((row) => {
                return this.#values.changed(row);
            })
    );

    constructor(values: TokenValues) {
        this.#values = values;
    }

    setPicking(next: boolean) {
        this.picking = next;
        this.close();
    }

    selectParent() {
        if (this.parent) {
            this.target = this.parent;
            this.highlighted = [];
        }
    }

    resetChanges() {
        for (const row of this.changedRows) {
            this.#values.reset(row);
        }
    }

    close() {
        this.target = null;
        this.highlighted = [];
        this.#hovered = null;
    }

    highlight(name: string | null) {
        this.highlighted = name ? this.#using(name) : [];
    }

    /** The preview components that draw with a token, for searching tokens by component name. */
    componentNames(token: string): string[] {
        const names = this.#using(token).map((element) => {
            return elementName(this.#componentRoot(element));
        });

        return [...new Set(names)];
    }

    detail(element: Element): string {
        const count = `${this.#peers(element)} on screen`;
        const variant = element.getAttribute('data-variant');

        return variant ? `${variant}, ${count}` : count;
    }

    trackHover = (event: PointerEvent) => {
        if (!this.picking || this.target) {
            return;
        }

        this.#hovered = event.target instanceof Element ? this.#componentRoot(event.target) : null;
    };

    clearHover = () => {
        this.#hovered = null;
    };

    suppressPointer = (event: MouseEvent) => {
        if (!this.picking || event.button !== 0) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
    };

    pick = (event: MouseEvent) => {
        if (!this.picking || !(event.target instanceof Element)) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        this.highlighted = [];
        this.target = this.#componentRoot(event.target);
    };

    #using(token: string): Element[] {
        if (!this.frame) {
            return [];
        }

        return elementsUsingToken(this.#currentIndex(), token, this.frame);
    }

    #componentRoot(element: Element): Element {
        const root = element.closest('[data-ui]');

        return root && this.frame?.contains(root) ? root : element;
    }

    #peers(element: Element): number {
        const ui = element.getAttribute('data-ui');

        if (!ui || !this.frame) {
            return 1;
        }

        const variant = element.getAttribute('data-variant');
        const selector = variant
            ? `[data-ui="${CSS.escape(ui)}"][data-variant="${CSS.escape(variant)}"]`
            : `[data-ui="${CSS.escape(ui)}"]`;

        return this.frame.querySelectorAll(selector).length;
    }

    #currentIndex(): TokenIndex {
        const live = document.getElementById('sivir-live-theme-style');
        const rules = live instanceof HTMLStyleElement ? (live.sheet?.cssRules.length ?? 0) : 0;
        const aliases = live?.textContent?.split('var(').length ?? 0;
        const key = `${document.styleSheets.length}:${rules}:${aliases}`;

        if (!this.#index || key !== this.#indexKey) {
            const sheets = Array.from(document.styleSheets).filter((sheet) => {
                return (
                    !(sheet.ownerNode instanceof Element) || sheet.ownerNode.id !== SCOPED_STYLE_ID
                );
            });

            this.#index = buildTokenIndex(collectRuleInputs(sheets), editableTokenNames);
            this.#indexKey = key;
        }

        return this.#index;
    }
}

export const [getElementTokens, setElementTokens] = createContext<ElementTokens>();
