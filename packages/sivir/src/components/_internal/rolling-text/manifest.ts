import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

/**
 * Rolling Text -- internal primitive. One line of status text that rolls up
 * when it changes. Shared by message and reasoning; not directly installable.
 */
export const manifest: Manifest = {
    name: '_internal/rolling-text',
    version: '1.0.0',
    visibility: 'internal',
    description:
        'Single status line that rolls to its next value. Consumed by message and reasoning.',
    files: [
        'components/_internal/rolling-text/rolling-text.svelte',
        'components/_internal/rolling-text/index.ts',
        'components/_internal/rolling-text/manifest.ts'
    ],
    components: [],
    shared: ['transition.getCssDuration', 'utils.cn'],
    peerDependencies: {
        cnfast: '^0.0.8',
        svelte: '^5.0.0',
        'tailwind-merge': '^3.0.0'
    }
};
