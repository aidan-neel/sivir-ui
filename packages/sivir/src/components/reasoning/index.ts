import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { Snippet } from 'svelte';
import type {
    HTMLAttributes,
    HTMLButtonAttributes,
    HTMLLiAttributes,
    HTMLOlAttributes
} from 'svelte/elements';
import Root from './reasoning.svelte';
import Content from './reasoning-content.svelte';
import Orb from './reasoning-orb.svelte';
import Step from './reasoning-step.svelte';
import Steps from './reasoning-steps.svelte';
import Trigger from './reasoning-trigger.svelte';

export type ReasoningRootProps = {
    /** While true, the trigger shows the current thought and elapsed time counts up. */
    streaming?: boolean;
    /** Set this when thinking was cut short. The settled label then reads Stopped after and the elapsed time. */
    stopped?: boolean;
    /** Whether the reasoning content is visible. Defaults to `false`; thinking never opens it. */
    open?: boolean;
    /** Elapsed seconds to show instead of the measured time, such as for a restored transcript. */
    duration?: number;
    onOpenChange?: (open: boolean) => void;
    onOpenChangeComplete?: (open: boolean) => void;
    children?: Snippet;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLAttributes<HTMLElement>, 'children'>;

export type ReasoningTriggerProps = {
    /** Who is thinking. Leave it out inside a message that already has a signature. */
    name?: string;
    avatar?: Snippet;
    /** The current thought while streaming. Each new text rolls up into place. Defaults to Thinking. */
    status?: string;
    /** The settled label once streaming ends. Defaults to Thought for and the elapsed time. */
    summary?: string;
    /** Rendered before the label, such as `Reasoning.Orb`. */
    icon?: Snippet<[ReasoningTriggerState]>;
    /** Sits at the end of the row once streaming ends, for example a Try again button. */
    action?: Snippet<[ReasoningTriggerState]>;
    /** Replaces everything inside the button. */
    children?: Snippet<[ReasoningTriggerState]>;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLButtonAttributes, 'children' | 'onclick' | 'title'>;

export type ReasoningTriggerState = Readonly<{
    open: boolean;
    streaming: boolean;
    stopped: boolean;
    seconds: number;
}>;

export type ReasoningOrbProps = {
    /** Runs the orb's wave while the model works. */
    active?: boolean;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export type ReasoningContentProps = DefaultProps &
    Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'id'>;

export type ReasoningStepsProps = DefaultProps & Omit<HTMLOlAttributes, 'children'>;

export type ReasoningStepStatus = 'active' | 'complete';

export type ReasoningStepProps = {
    title: string;
    /** An active step shimmers its title. Defaults to `complete`. */
    status?: ReasoningStepStatus;
    /** Turns the title into a toggle for the step body. */
    collapsible?: boolean;
    /** Whether a collapsible step shows its body. Defaults to `true`. */
    open?: boolean;
    icon?: Snippet;
    children?: Snippet;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLLiAttributes, 'children' | 'title'>;

export { Content, Orb, Root, Step, Steps, Trigger };
