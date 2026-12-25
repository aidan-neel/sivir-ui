import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'agent',
    version: '1.0.0',
    visibility: 'public',
    description:
        'One coding-agent run: a thought, live searches, reads, edits and commands with diffs and output, a streamed report, and the changed files.',
    files: [
        'blocks/agent/agent.svelte',
        'blocks/agent/agent-calls.svelte',
        'blocks/agent/agent-call.svelte',
        'blocks/agent/agent-answer.svelte',
        'blocks/agent/agent-files.svelte',
        'blocks/agent/agent-text.svelte',
        'blocks/agent/labels.ts',
        'blocks/agent/motion.ts',
        'blocks/agent/index.ts',
        'blocks/agent/manifest.ts'
    ],
    components: [
        'button',
        'file-diff',
        'message',
        'reasoning',
        'response-stream',
        'spinner',
        'tool'
    ],
    shared: ['transition', 'utils.cn'],
    peerDependencies: {
        '@lucide/svelte': '^1.0.0',
        svelte: '^5.0.0'
    }
};
