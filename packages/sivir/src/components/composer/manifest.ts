import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'composer',
    version: '1.0.0',
    visibility: 'public',
    description:
        'Agent prompt form with a writing card, queue shelf, mention menu, settings footer, and send/stop action.',
    files: [
        'components/composer/composer.svelte',
        'components/composer/composer-card.svelte',
        'components/composer/composer-input.svelte',
        'components/composer/composer-toolbar.svelte',
        'components/composer/composer-actions.svelte',
        'components/composer/composer-submit.svelte',
        'components/composer/composer-footer.svelte',
        'components/composer/composer-shelf.svelte',
        'components/composer/composer-shelf-header.svelte',
        'components/composer/composer-shelf-item.svelte',
        'components/composer/composer-menu.svelte',
        'components/composer/composer-menu-item.svelte',
        'components/composer/context.svelte.ts',
        'components/composer/text.ts',
        'components/composer/variants.ts',
        'components/composer/index.ts',
        'components/composer/manifest.ts'
    ],
    components: ['button'],
    shared: ['utils.cn', 'utils.createContext', 'transition'],
    peerDependencies: {
        '@lucide/svelte': '^1.7.0',
        cnfast: '^0.0.8',
        svelte: '^5.0.0',
        'tailwind-merge': '^3.0.0',
        'tailwind-variants': '^3.0.0'
    }
};
