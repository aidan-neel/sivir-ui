import { createContext } from '@sivir-ui/svelte/utils';

export type ConversationContext = {
    get follow(): boolean;
    set follow(value: boolean);
    get threshold(): number;
    get atBottom(): boolean;
    set atBottom(value: boolean);
    get scrollingToBottom(): boolean;
    set scrollingToBottom(value: boolean);
    /** True while a jump to a prompt scrolls, so passing the end does not resume following. */
    get scrollingToPrompt(): boolean;
    set scrollingToPrompt(value: boolean);
    get viewport(): HTMLDivElement | undefined;
    set viewport(value: HTMLDivElement | undefined);
    get transcript(): HTMLElement | undefined;
    set transcript(value: HTMLElement | undefined);
    get prompts(): HTMLElement[];
    get replied(): boolean;
    readTranscript: () => void;
    scrollToBottom: (behavior?: ScrollBehavior) => void;
    scrollToPrompt: (prompt: HTMLElement) => void;
};

const { set: setConversationContext, get: getConversationContext } =
    createContext<ConversationContext>('conversation');

export { getConversationContext, setConversationContext };
