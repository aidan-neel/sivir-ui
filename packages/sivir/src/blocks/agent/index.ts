import type { FileDiffLine } from '@sivir-ui/svelte/components/file-diff';
import type { Snippet } from 'svelte';
import Agent from './agent.svelte';

export type AgentStatus = 'thinking' | 'working' | 'answering' | 'complete' | 'error';

export type AgentCallKind = 'search' | 'read' | 'edit' | 'run';

export type AgentCallStatus = 'running' | 'complete' | 'error';

export type AgentCall = {
    id: string;
    kind: AgentCallKind;
    /** What the call acts on: a search term, a file path, or a command. */
    target: string;
    status: AgentCallStatus;
    /** The changed lines of an edit. Opens below the run when the call finishes. */
    diff?: FileDiffLine[];
    /** The highlight.js language of `diff`, such as `ts`. */
    lang?: string;
    /** What the call printed. Opens on its own only when the call fails. */
    output?: string;
};

export type AgentChangedFile = {
    file: string;
    additions: number;
    deletions: number;
};

export type AgentProps = {
    request: string;
    /** Who does the work. Signs the report. */
    name: string;
    avatar?: Snippet;
    /** The plan before the first call. Append to it while `status` is `thinking`. */
    thought?: string;
    /** Every call so far, in order. */
    calls?: AgentCall[];
    /** Paragraphs. Append to the last one while `status` is `answering`. */
    answer?: string[];
    /** Listed under the answer once the run is complete. */
    changedFiles?: AgentChangedFile[];
    status: AgentStatus;
    /** Seconds spent thinking, for a run restored from history. Measured when omitted. */
    thoughtDuration?: number;
    /** Says why it stopped when `status` is `error`. The signature already says Stopped early. */
    errorMessage?: string;
    /** Set this to `false` on earlier turns, so only the last reply is signed. Defaults to `true`. */
    latest?: boolean;
    /** Adds a Try again button after an error. Clear the run's data before you start again. */
    onRetry?: () => void;
};

export { Agent };
export default Agent;
