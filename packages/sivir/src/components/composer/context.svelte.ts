import { createContext } from '@sivir-ui/svelte/utils';
import type { Snippet } from 'svelte';
import type { ComposerContextVariant, ComposerStatus, ComposerVoiceStatus } from '.';
import type { EdgeReveal } from './edge-reveal.svelte';
import type { TokenSpan } from './tokens';

export type ComposerMenuController = {
    readonly id: string;
    readonly activeId: string | undefined;
    /** Returns whether the menu used the key. */
    handleKey: (event: KeyboardEvent) => boolean;
};

export type ComposerVoiceController = {
    readonly status: ComposerVoiceStatus;
    readonly level: number;
    readonly interim: string;
    /** What the input says while it has no text. */
    readonly message: string;
    readonly seconds: number;
    readonly finishLabel: string;
    readonly finishingLabel: string;
    readonly cancelLabel: string;
    readonly retryLabel: string;
    finish: () => void;
    cancel: () => void;
    /** Returns whether dictation used the key. */
    handleKey: (event: KeyboardEvent) => boolean;
};

export type ComposerUsageController = {
    readonly variant: ComposerContextVariant;
    readonly spans: readonly TokenSpan[];
    readonly used: number;
    readonly limit: number;
    readonly compactAt: number | undefined;
    readonly nearlyFull: boolean;
    readonly compacting: boolean;
    readonly compactable: boolean;
    readonly details: Snippet | undefined;
    /** Opens and closes the breakdown that the edge shows in the footer. */
    readonly reveal: EdgeReveal;
    compact: () => void;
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
    /** Set while dictation is on screen. */
    voice: ComposerVoiceController | undefined;
    usage: ComposerUsageController | undefined;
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

const { set: setComposerVoiceContext, get: getComposerVoiceContext } =
    createContext<ComposerVoiceController>('composer-voice');

const { set: setComposerUsageContext, get: getComposerUsageContext } =
    createContext<ComposerUsageController>('composer-context');

export {
    getComposerContext,
    getComposerMenuContext,
    getComposerUsageContext,
    getComposerVoiceContext,
    setComposerContext,
    setComposerMenuContext,
    setComposerUsageContext,
    setComposerVoiceContext
};
