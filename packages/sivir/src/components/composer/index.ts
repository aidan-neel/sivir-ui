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
import Context from './composer-context.svelte';
import ContextBar from './composer-context-bar.svelte';
import ContextCompact from './composer-context-compact.svelte';
import ContextContent from './composer-context-content.svelte';
import ContextLegend from './composer-context-legend.svelte';
import ContextStatus from './composer-context-status.svelte';
import ContextTotal from './composer-context-total.svelte';
import ContextTrigger from './composer-context-trigger.svelte';
import Footer from './composer-footer.svelte';
import Input from './composer-input.svelte';
import Menu from './composer-menu.svelte';
import MenuItem from './composer-menu-item.svelte';
import Shelf from './composer-shelf.svelte';
import ShelfHeader from './composer-shelf-header.svelte';
import ShelfItem from './composer-shelf-item.svelte';
import Submit from './composer-submit.svelte';
import Toolbar from './composer-toolbar.svelte';
import Voice from './composer-voice.svelte';
import VoiceCancel from './composer-voice-cancel.svelte';
import VoiceFinish from './composer-voice-finish.svelte';
import VoiceTime from './composer-voice-time.svelte';
import VoiceWave from './composer-voice-wave.svelte';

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

export type ComposerVoiceStatus = 'idle' | 'starting' | 'listening' | 'finishing' | 'error';

export type ComposerVoiceProps = {
    /** Anything but `idle` replaces the toolbar with the dictation row. */
    status?: ComposerVoiceStatus;
    /** How loud the microphone is right now, from 0 to 1. */
    level?: number;
    /** Words that may still change. The input shows them muted, after the value. */
    interim?: string;
    /** Why dictation failed, shown while `status` is `error`. */
    error?: string;
    onFinish?: () => void;
    onCancel?: () => void;
    /** Shows a Try again button while `status` is `error`. */
    onRetry?: () => void;
    startingLabel?: string;
    listeningLabel?: string;
    finishingLabel?: string;
    finishLabel?: string;
    cancelLabel?: string;
    retryLabel?: string;
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class' | 'role'>;

export type ComposerVoiceCancelProps = ComposerVoiceButtonProps;

export type ComposerVoiceFinishProps = ComposerVoiceButtonProps;

type ComposerVoiceButtonProps = {
    class?: string;
    children?: Snippet;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLButtonAttributes, 'children' | 'class' | 'type' | 'onclick'>;

export type ComposerVoiceWaveProps = {
    class?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type ComposerVoiceTimeProps = {
    class?: string;
    /** Receives the seconds spent listening. */
    children?: Snippet<[number]>;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'class' | 'role'>;

export type ComposerContextVariant = 'ring' | 'edge';

export type ComposerContextSegment = {
    label: string;
    tokens: number;
    /** Any CSS color. Segments get distinct theme colors in order when left out. */
    color?: string;
};

export type ComposerContextProps = {
    /** What fills the context window, largest first. */
    segments: readonly ComposerContextSegment[];
    /** How many tokens the model can hold. */
    limit: number;
    /** `ring` opens a card from the footer. `edge` fills the card's bottom border. */
    variant?: ComposerContextVariant;
    /** The token count at which the conversation compacts itself. The meter turns to a warning there. */
    compactAt?: number;
    compacting?: boolean;
    /** Shows a compact button. */
    onCompact?: () => void;
    /** Replaces the trigger and card of a ring, or the footer details of an edge. */
    children?: Snippet;
};

export type ComposerContextTriggerProps = {
    class?: string;
    children?: Snippet;
    'aria-label'?: string;
};

export type ComposerContextContentProps = {
    class?: string;
    children?: Snippet;
};

export type ComposerContextTotalProps = ComposerContextTextProps;

export type ComposerContextStatusProps = ComposerContextTextProps;

type ComposerContextTextProps = {
    class?: string;
    children?: Snippet;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'class'>;

export type ComposerContextBarProps = {
    class?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'class'>;

export type ComposerContextLegendProps = {
    orientation?: 'horizontal' | 'vertical';
    class?: string;
} & Omit<HTMLAttributes<HTMLUListElement>, 'children' | 'class'>;

export type ComposerContextCompactProps = {
    class?: string;
    children?: Snippet;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLButtonAttributes, 'children' | 'class' | 'type' | 'onclick'>;

export {
    Actions,
    Card,
    Context,
    ContextBar,
    ContextCompact,
    ContextContent,
    ContextLegend,
    ContextStatus,
    ContextTotal,
    ContextTrigger,
    Footer,
    Input,
    Menu,
    MenuItem,
    Root,
    Shelf,
    ShelfHeader,
    ShelfItem,
    Submit,
    Toolbar,
    Voice,
    VoiceCancel,
    VoiceFinish,
    VoiceTime,
    VoiceWave
};
