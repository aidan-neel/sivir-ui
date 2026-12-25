export type Playback = {
    wait: (ms: number) => Promise<void>;
    /** Sends text a word at a time, the way a model streams it. */
    type: (text: string, send: (chunk: string) => void) => Promise<void>;
};

const wordInterval = 45;

/** Runs a scripted stream for a block demo. Returns a function that stops it. */
export function play(script: (playback: Playback) => Promise<void>): () => void {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function wait(ms: number) {
        return new Promise<void>((resolve) => {
            timer = setTimeout(resolve, ms);
        });
    }

    async function type(text: string, send: (chunk: string) => void) {
        for (const word of text.match(/\S+\s*/g) ?? []) {
            send(word);
            await wait(wordInterval);
        }
    }

    script({ wait, type });

    return () => {
        clearTimeout(timer);
    };
}
