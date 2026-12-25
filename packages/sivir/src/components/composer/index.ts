import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { Component, Snippet } from 'svelte';
import type {
    HTMLAttributes,
    HTMLButtonAttributes,
    HTMLFormAttributes,
    HTMLTextareaAttributes
} from 'svelte/elements';
import Root from './composer.svelte';
import Actions from './composer-actions.svelte';
import Card from './composer-card.svelte';
import Footer from './composer-footer.svelte';
import Input from './composer-input.svelte';
import Menu from './composer-menu.svelte';
import MenuItem from './composer-menu-item.svelte';
import Shelf from './composer-shelf.svelte';
import ShelfHeader from './composer-shelf-header.svelte';
import ShelfItem from './composer-shelf-item.svelte';
import Submit from './composer-submit.svelte';
import Toolbar from './composer-toolbar.svelte';

export type ComposerStatus = 'idle' | 'submitting' | 'error';

export type ComposerProps = {
    value?: string;
    status?: ComposerStatus;
    /** Whether a response is being generated independently of submission state. */
    generating?: boolean;
    disabled?: boolean;
    allowEmpty?: boolean;
    onSubmit: (value: string, event: SubmitEvent) => void | Promise<void>;
    onStop?: () => void;
    class?: string;
    children?: Snippet;
} & Omit<
    HTMLFormAttributes,
    'children' | 'class' | 'onsubmit' | 'action' | 'method' | 'target' | 'enctype'
>;

export type ComposerMentionTone = 'neutral' | 'primary' | 'info' | 'success' | 'warning';

export type ComposerMention = {
    /** The exact text to highlight, including its trigger, such as `@cart.ts`. */
    text: string;
    tone?: ComposerMentionTone;
    /** Drawn over the first character, so it suits a wide trigger such as `@`. */
    icon?: Component<{ size?: number | string }>;
};

export type ComposerCardProps = {
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type ComposerInputProps = {
    submitOnEnter?: boolean;
    /** Text shown as tinted chips wherever it appears as a whole word. The value stays plain text. */
    mentions?: readonly ComposerMention[];
    element?: HTMLTextAreaElement;
    class?: string;
} & Omit<HTMLTextareaAttributes, 'children' | 'class' | 'value'>;

export type ComposerToolbarProps = {
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'role'>;

export type ComposerActionsProps = {
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type ComposerFooterProps = {
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type ComposerShelfProps = {
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'role'>;

export type ComposerShelfHeaderProps = {
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type ComposerShelfItemProps = {
    /** Controls shown at the end of the row on hover, on focus, and always on touch screens. */
    actions?: Snippet;
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type ComposerMenuProps = {
    /** The text that opens the menu at the start of a word. */
    trigger?: string;
    /** Whether items are matched against the typed text. Turn off when you filter them yourself. */
    filter?: boolean;
    /** Runs with the text typed after the trigger while the menu is open. */
    onQueryChange?: (query: string) => void;
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'role' | 'id'>;

export type ComposerMenuItemProps = {
    /** Inserted after the trigger, and matched against the typed text. */
    value: string;
    /** Extra text to match, such as a folder. */
    keywords?: readonly string[];
    /** Whether choosing the item writes it into the prompt. When false, the typed text is removed. */
    insert?: boolean;
    disabled?: boolean;
    onSelect?: (value: string) => void;
    class?: string;
    children?: Snippet;
} & Partial<Record<`data-${string}`, string | boolean | null>>;

export type ComposerSubmitProps = {
    label?: string;
    queueLabel?: string;
    stopLabel?: string;
    loadingLabel?: string;
    children?: Snippet<[ComposerSubmitState]>;
    element?: HTMLButtonElement | HTMLAnchorElement;
    onclick?: (event: MouseEvent) => void;
    class?: string;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLButtonAttributes, 'children' | 'class' | 'type' | 'onclick'>;

export type ComposerSubmitAction = 'send' | 'queue' | 'stop' | 'pending';

export type ComposerSubmitState = Readonly<{
    action: ComposerSubmitAction;
    generating: boolean;
    empty: boolean;
}>;

export {
    Actions,
    Card,
    Footer,
    Input,
    Menu,
    MenuItem,
    Root,
    Shelf,
    ShelfHeader,
    ShelfItem,
    Submit,
    Toolbar
};
