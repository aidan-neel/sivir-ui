import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
import Root from './message.svelte';
import Actions from './message-actions.svelte';
import Content from './message-content.svelte';
import Editor from './message-editor.svelte';
import Icon from './message-icon.svelte';
import Signature from './message-signature.svelte';

export type MessageFrom = 'assistant' | 'user' | 'system';
export type MessageStatus = 'idle' | 'streaming' | 'error';

export type MessageRootProps = {
    from?: MessageFrom;
    status?: MessageStatus;
    children?: Snippet;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLElement>, 'children' | 'aria-busy'>;

export type MessageContentProps = DefaultProps & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type MessageIconProps = DefaultProps & Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export type MessageActionsProps = DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'role'>;

export type MessageSignatureProps = {
    name?: string;
    timestamp?: string;
    avatar?: Snippet;
    /** Defaults to "Writing" while streaming and "Stopped early" after an error. */
    status?: string;
    /** Set this when messages are not siblings. By default only the last reply shows its signature. */
    latest?: boolean;
    /** Sits at the end of the row, for example a Continue button. */
    action?: Snippet;
    /** Message.Actions. They stay available on older replies. */
    children?: Snippet;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLElement>, 'children'>;

export type MessageEditorActions = {
    empty: boolean;
    submit: () => void;
    cancel: () => void;
};

export type MessageEditorProps = {
    value?: string;
    /** Receives the trimmed text. Enter and the submit button both call it. */
    onSubmit?: (value: string) => void;
    /** Escape and the cancel button both call it. */
    onCancel?: () => void;
    submitLabel?: string;
    cancelLabel?: string;
    /** Replaces the Cancel and Send buttons. */
    actions?: Snippet<[MessageEditorActions]>;
    class?: string;
} & Omit<HTMLFormAttributes, 'children' | 'class' | 'onsubmit'>;

export { Actions, Content, Editor, Icon, Root, Signature };
