import type { ComposerMention } from '.';

export type TriggerMatch = {
    start: number;
    end: number;
    query: string;
};

export type TextSegment = {
    start: number;
    text: string;
    mention?: ComposerMention;
};

const OPENS_TOKEN = /[\s([{"']/;
const CONTINUES_TOKEN = /^(?:[\p{L}\p{N}_-]|[./\\:@][\p{L}\p{N}_])/u;

function opensToken(value: string, index: number) {
    return index === 0 || OPENS_TOKEN.test(value[index - 1]);
}

/** Finds the `trigger` word being typed at the caret. */
export function findTrigger(
    value: string,
    caret: number,
    trigger: string
): TriggerMatch | undefined {
    if (trigger === '' || caret < trigger.length) {
        return undefined;
    }

    const start = value.lastIndexOf(trigger, caret - trigger.length);

    if (start === -1 || !opensToken(value, start)) {
        return undefined;
    }

    const query = value.slice(start + trigger.length, caret);

    if (/\s/.test(query)) {
        return undefined;
    }

    return {
        start,
        end: caret,
        query
    };
}

/** Splits text into plain runs and whole-word mentions. The longest mention wins. */
export function splitMentions(value: string, mentions: readonly ComposerMention[]): TextSegment[] {
    const candidates = mentions
        .filter((mention) => {
            return mention.text !== '';
        })
        .sort((a, b) => {
            return b.text.length - a.text.length;
        });
    const segments: TextSegment[] = [];
    let plainStart = 0;
    let index = 0;

    function pushPlain(end: number) {
        if (end > plainStart) {
            segments.push({
                start: plainStart,
                text: value.slice(plainStart, end)
            });
        }
    }

    while (index < value.length) {
        const mention = opensToken(value, index)
            ? candidates.find((candidate) => {
                  return (
                      value.startsWith(candidate.text, index) &&
                      !CONTINUES_TOKEN.test(value.slice(index + candidate.text.length))
                  );
              })
            : undefined;

        if (!mention) {
            index += 1;
            continue;
        }

        pushPlain(index);
        segments.push({
            start: index,
            text: mention.text,
            mention
        });
        index += mention.text.length;
        plainStart = index;
    }

    pushPlain(value.length);

    return segments;
}

/** Replaces a range as if it were typed, so the browser keeps its undo history. */
export function replaceRange(input: HTMLTextAreaElement, start: number, end: number, text: string) {
    input.focus();
    input.setSelectionRange(start, end);

    const replaced =
        typeof document.execCommand === 'function' &&
        document.execCommand(text === '' ? 'delete' : 'insertText', false, text);

    if (replaced) {
        return;
    }

    input.setRangeText(text, start, end, 'end');
    input.dispatchEvent(new InputEvent('input', { bubbles: true }));
}
