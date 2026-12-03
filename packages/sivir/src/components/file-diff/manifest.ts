import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'file-diff',
    version: '1.3.0',
    visibility: 'public',
    description:
        'Unified diff for one file: path and change counts in a top bar, old and new line-number gutters, and rows highlighted with highlight.js. theme="custom" drops the built-in token colors so a highlight.js stylesheet can apply.',
    role: 'table',
    files: [
        'components/file-diff/file-diff.svelte',
        'components/file-diff/file-diff-top-bar.svelte',
        'components/file-diff/file-diff-filename.svelte',
        'components/file-diff/file-diff-plus-minus.svelte',
        'components/file-diff/file-diff-content.svelte',
        'components/file-diff/file-diff-row.svelte',
        'components/file-diff/file-diff-line-number.svelte',
        'components/file-diff/highlight.ts',
        'components/file-diff/index.ts',
        'components/file-diff/manifest.ts'
    ],
    components: ['_internal/highlight', 'icon'],
    shared: ['utils.cn'],
    peerDependencies: {
        '@hugeicons/core-free-icons': '^4.4.0',
        'highlight.js': '^11.0.0',
        cnfast: '^0.0.8',
        svelte: '^5.0.0'
    }
};
