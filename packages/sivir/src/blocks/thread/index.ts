import Thread from './thread.svelte';

export type ThreadStatus = 'thinking' | 'answering' | 'complete' | 'error';

export type ThreadStepStatus = 'active' | 'complete';

export type ThreadSource = {
    href: string;
    /** The site name shown on the chip, such as `nngroup.com`. */
    domain: string;
    /** Favicon URL. The first letter of `domain` stands in when it is missing. */
    icon?: string;
    title: string;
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

/** A run of answer text and the pages that back it. */
export type ThreadPart = {
    text: string;
    sources?: ThreadSource[];
};

export type ThreadProps = {
    question: string;
    /** What the model did before answering, in order. */
    steps?: ThreadStep[];
    /** Paragraphs of parts. Append text to the last part while `status` is `answering`. */
    answer?: ThreadPart[][];
    status: ThreadStatus;
    /** Seconds spent thinking, for a thread restored from history. Measured when omitted. */
    duration?: number;
    /** Shown when `status` is `error`. */
    errorMessage?: string;
    /** Adds a Try again button to the error. Clear `steps` and `answer` before you ask again. */
    onRetry?: () => void;
};

export { Thread };
export default Thread;
