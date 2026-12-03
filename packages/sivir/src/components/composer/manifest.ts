import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'composer',
    version: '1.0.0',
    visibility: 'public',
    description:
        'Controlled agent-message form with autoresizing input, toolbar, and send/stop action.',
    files: [
        'components/composer/composer.svelte',
        'components/composer/composer-input.svelte',
        'components/composer/composer-toolbar.svelte',
        'components/composer/composer-actions.svelte',
        'components/composer/composer-submit.svelte',
        'components/composer/context.svelte.ts',
        'components/composer/index.ts',
        'components/composer/manifest.ts'
    ],
    components: ['button', 'icon'],
    shared: ['utils.cn', 'utils.createContext'],
    peerDependencies: {
        '@hugeicons/core-free-icons': '^4.4.0',
        cnfast: '^0.0.8',
        svelte: '^5.0.0',
        'tailwind-merge': '^3.0.0'
    }
};
