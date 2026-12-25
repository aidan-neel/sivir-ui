import { createContext } from '@sivir-ui/svelte/utils';
import type { ComposerStatus } from '.';

export type ComposerMenuController = {
    readonly id: string;
    readonly activeId: string | undefined;
    /** Returns whether the menu used the key. */
    handleKey: (event: KeyboardEvent) => boolean;
};

export type ComposerContext = {
    value: string;
    readonly status: ComposerStatus;
    readonly disabled: boolean;
    readonly allowEmpty: boolean;
    readonly generating: boolean | undefined;
    readonly pending: boolean;
    /** The caret offset, or `undefined` while the input is blurred or has a range selected. */
    caret: number | undefined;
    input: HTMLTextAreaElement | undefined;
    card: HTMLElement | undefined;
    menu: ComposerMenuController | undefined;
    submit: () => void;
    stop: () => void;
};

export type ComposerMenuContext = {
    readonly query: string;
    readonly filter: boolean;
    activeId: string | undefined;
    /** Keeps an enabled option active after options mount or unmount. */
    sync: () => void;
    select: (value: string, insert: boolean) => void;
};

const { set: setComposerContext, get: getComposerContext } =
    createContext<ComposerContext>('composer');

const { set: setComposerMenuContext, get: getComposerMenuContext } =
    createContext<ComposerMenuContext>('composer-menu');

export { getComposerContext, getComposerMenuContext, setComposerContext, setComposerMenuContext };
