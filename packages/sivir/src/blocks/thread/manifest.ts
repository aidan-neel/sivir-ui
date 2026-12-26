import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'thread',
    version: '1.0.0',
    visibility: 'public',
    description:
        'One question and its answer: a live reasoning trace that searches and reads sources, then streamed text whose claims link to the passages behind them.',
    files: [
        'blocks/thread/thread.svelte',
        'blocks/thread/thread-steps.svelte',
        'blocks/thread/thread-answer.svelte',
        'blocks/thread/thread-citation.svelte',
        'blocks/thread/thread-text.svelte',
        'blocks/thread/motion.ts',
        'blocks/thread/index.ts',
        'blocks/thread/manifest.ts'
    ],
    components: ['button', 'message', 'reasoning', 'response-stream', 'source', 'spinner'],
    shared: ['transition', 'utils.cn'],
    peerDependencies: {
        '@lucide/svelte': '^1.0.0',
        svelte: '^5.0.0'
    }
};
