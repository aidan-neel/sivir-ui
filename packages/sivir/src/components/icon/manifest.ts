import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'icon',
    version: '1.0.0',
    visibility: 'public',
    description: 'Renders a Hugeicons icon as inline SVG, on the server and in the browser.',
    files: [
        'components/icon/icon.svelte',
        'components/icon/index.ts',
        'components/icon/manifest.ts'
    ],
    components: [],
    shared: [],
    peerDependencies: {
        '@hugeicons/core-free-icons': '^4.4.0',
        svelte: '^5.0.0'
    }
};
