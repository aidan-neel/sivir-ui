import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLButtonAttributes } from 'svelte/elements';
import Root from './conversation.svelte';
import Content from './conversation-content.svelte';
import Empty from './conversation-empty.svelte';
import Rail from './conversation-rail.svelte';
import ScrollButton from './conversation-scroll-button.svelte';

export type ConversationRootProps = {
    /** Whether new content should keep the transcript pinned to its latest message. */
    follow?: boolean;
    /** Distance from the bottom, in pixels, that still counts as following. */
    threshold?: number;
    children?: Snippet;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ConversationContentProps = {
    /** Classes applied to the inner transcript stack rather than the scroll viewport. */
    transcriptClass?: string;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role' | 'aria-live' | 'aria-relevant'>;

export type ConversationEmptyProps = {
    /** An avatar or icon above the title. */
    icon?: Snippet;
    title?: string;
    description?: string;
    /** Sits under the title and fills the width, so it can hold a Composer. */
    action?: Snippet;
    children?: Snippet;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ConversationPrompt = {
    /** Position of the prompt in the transcript, starting at 0. */
    index: number;
    prompt: string;
    /** First paragraph of the reply, once there is one. */
    reply?: string;
};

export type ConversationRailProps = {
    /** Replaces the text in the card beside the pointed tick. */
    children?: Snippet<[ConversationPrompt]>;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLElement>, 'children'>;

export type ConversationScrollButtonProps = {
    /** Visible text of the button. */
    label?: string;
    /** Replaces the label when a reply finishes while the reader is scrolled up. */
    reply?: Snippet;
    class?: string;
} & Omit<
    HTMLButtonAttributes,
    'children' | 'class' | 'aria-label' | 'disabled' | 'tabindex' | 'type'
>;

export { Content, Empty, Rail, Root, ScrollButton };
