import type { Snippet } from 'svelte';
import Thread from './thread.svelte';

export type ThreadStatus = 'thinking' | 'answering' | 'complete' | 'error';

export type ThreadStepStatus = 'active' | 'complete';

export type ThreadSource = {
    href: string;
    /** The site name, such as `nngroup.com`. */
    domain: string;
    /** Favicon URL. A globe stands in when it is missing. */
    icon?: string;
    title: string;
    /** The page's exact words that back the claim. */
    quotes?: string[];
    /** Your own summary of the page, for when you have no exact words. */
    description?: string;
};

export type ThreadStep =
    | {
          id: string;
          kind: 'search';
          query: string;
          /** Add each source as the model opens it. */
          sources: ThreadSource[];
          status: ThreadStepStatus;
      }
    | {
          id: string;
          kind: 'thought';
          title: string;
          /** Append to this while the step is active. */
          text: string;
          status: ThreadStepStatus;
      };

/** A run of answer text. With `sources` it is a claim, underlined and linked to them. */
export type ThreadPart = {
    text: string;
    /** Set these when you add the part, before its text starts to arrive. */
    sources?: ThreadSource[];
};

export type ThreadProps = {
    question: string;
    /** Who answers. Signs the reply. */
    name: string;
    avatar?: Snippet;
    /** What the model did before answering, in order. */
    steps?: ThreadStep[];
    /** Paragraphs of parts. Append text to the last part while `status` is `answering`. */
    answer?: ThreadPart[][];
    status: ThreadStatus;
    /** Seconds spent thinking, for a thread restored from history. Measured when omitted. */
    duration?: number;
    /** Says why it stopped when `status` is `error`. The signature already says Stopped early. */
    errorMessage?: string;
    /** Set this to `false` on earlier turns, so only the last reply is signed. Defaults to `true`. */
    latest?: boolean;
    /** Adds a Try again button after an error. Clear `steps` and `answer` before you ask again. */
    onRetry?: () => void;
};

export { Thread };
export default Thread;
