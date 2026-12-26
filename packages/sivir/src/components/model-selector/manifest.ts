import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'model-selector',
    version: '1.0.0',
    visibility: 'public',
    description:
        'Picker for AI models with search, provider filters, favorites, model details, and an effort slider.',
    files: [
        'components/model-selector/model-selector.svelte',
        'components/model-selector/model-selector-trigger.svelte',
        'components/model-selector/model-selector-value.svelte',
        'components/model-selector/model-selector-content.svelte',
        'components/model-selector/model-selector-panel.svelte',
        'components/model-selector/model-selector-search.svelte',
        'components/model-selector/model-selector-providers.svelte',
        'components/model-selector/model-selector-list.svelte',
        'components/model-selector/model-selector-group.svelte',
        'components/model-selector/model-selector-item.svelte',
        'components/model-selector/model-selector-empty.svelte',
        'components/model-selector/model-selector-detail.svelte',
        'components/model-selector/model-selector-title.svelte',
        'components/model-selector/model-selector-facts.svelte',
        'components/model-selector/model-selector-effort.svelte',
        'components/model-selector/model-selector-favorite.svelte',
        'components/model-selector/models.ts',
        'components/model-selector/context.svelte.ts',
        'components/model-selector/index.ts',
        'components/model-selector/manifest.ts'
    ],
    components: ['button', 'popover', 'slider'],
    shared: ['utils.cn', 'utils.createContext', 'utils.travelingHighlight', 'transition'],
    peerDependencies: {
        '@lucide/svelte': '^1.7.0',
        cnfast: '^0.0.8',
        svelte: '^5.0.0'
    }
};
