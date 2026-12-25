import type { ConversationPrompt } from '.';

const PROMPT = '[data-ui="message"][data-from="user"]';
const REPLY = '[data-ui="message"][data-from="assistant"]';
const CONTENT = '[data-ui="message-content"]';

function readText(element: Element | null | undefined) {
    return element?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

/** Skips paragraphs that belong to reasoning, tool output or other nested components. */
function readFirstParagraph(content: Element | null) {
    const paragraph = Array.from(content?.querySelectorAll('p') ?? []).find((candidate) => {
        const owner = candidate.parentElement?.closest('[data-ui]');

        return (owner === content || owner?.matches('[data-ui="markdown"]')) && readText(candidate);
    });

    return readText(paragraph ?? content);
}

export function findPrompts(transcript: Element) {
    return Array.from(transcript.querySelectorAll<HTMLElement>(PROMPT));
}

export function findFinishedReply(transcript: Element) {
    return Array.from(transcript.querySelectorAll(`${REPLY}:not([data-state="streaming"])`)).at(-1);
}

export function readPrompt(element: HTMLElement) {
    return readText(element.querySelector(CONTENT));
}

export function describePrompt(
    transcript: Element,
    element: HTMLElement,
    index: number
): ConversationPrompt {
    const messages = Array.from(transcript.querySelectorAll(`${PROMPT}, ${REPLY}`));
    const next = messages[messages.indexOf(element) + 1];
    const reply = next?.matches(REPLY)
        ? readFirstParagraph(next.querySelector(CONTENT))
        : undefined;

    return {
        index,
        prompt: readPrompt(element),
        reply: reply || undefined
    };
}
