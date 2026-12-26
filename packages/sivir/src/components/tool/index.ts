import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { Snippet } from 'svelte';
import type { HTMLAttributes, HTMLLiAttributes, HTMLOlAttributes } from 'svelte/elements';
import Root from './tool.svelte';
import Actions from './tool-actions.svelte';
import Call from './tool-call.svelte';
import Detail from './tool-detail.svelte';
import Input from './tool-input.svelte';
import Output from './tool-output.svelte';
import Strip from './tool-strip.svelte';
import Time from './tool-time.svelte';

export type ToolState = 'running' | 'approval' | 'complete' | 'error';

export type ToolRootProps = {
    /** While true, elapsed time counts up for `Tool.Time`. */
    running?: boolean;
    /** Elapsed seconds to show instead of the measured time, such as for a restored transcript. */
    duration?: number;
    /** The `value` of the selected call. That call widens to show its label, and its `Tool.Detail` opens. */
    value?: string;
    /** Runs when the user selects a call, or `undefined` when they close it. */
    onValueChange?: (value: string | undefined) => void;
    children?: Snippet;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLAttributes<HTMLElement>, 'children'>;

export type ToolStripProps = DefaultProps & Omit<HTMLOlAttributes, 'children'>;

export type ToolCallProps = {
    /** Links the call to the `Tool.Detail` with the same value. Defaults to a generated id. */
    value?: string;
    /** What the call does, such as Read, or Reading while it runs. */
    action: string;
    /** What the call acts on, such as a path, query, or command. */
    target?: string;
    /** A complete call is an icon until it is selected. Every other state shows its label. Defaults to `complete`. */
    state?: ToolState;
    /** How many repeated calls this one stands for. Shown beside the icon when above 1. */
    count?: number;
    /** Defaults to a dot. A spinner replaces it while the call runs. */
    icon?: Snippet;
    /** A short result shown after the target, such as lines changed. */
    children?: Snippet;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLLiAttributes, 'children' | 'value'>;

export type ToolActionsProps = DefaultProps & Omit<HTMLLiAttributes, 'children'>;

export type ToolTimeProps = Omit<DefaultProps, 'children'> & Omit<HTMLLiAttributes, 'children'>;

export type ToolDetailProps = {
    /** The `value` of the call this belongs to. */
    value: string;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'id'>;

export type ToolInputProps = {
    /** A caption above the box, for when input and output appear together. */
    label?: string;
    children?: Snippet;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ToolOutputProps = {
    /** A caption above the box, for when input and output appear together. */
    label?: string;
    children?: Snippet;
} & DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export { Actions, Call, Detail, Input, Output, Root, Strip, Time };
