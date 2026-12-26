import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'source',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Citation for a page a model read. Claim underlines the words a page supports, and the site icon follows them. Hovering or focusing it opens a card with the page title and the quoted passages. Pager steps through several pages for one claim. Without a Claim it is a plain link with a site icon and name. External links open in a new tab, and Content renders after mount so it is safe inside a paragraph.',
    files: [
        'components/source/source.svelte',
        'components/source/source-link.svelte',
        'components/source/source-icon.svelte',
        'components/source/source-label.svelte',
        'components/source/source-claim.svelte',
        'components/source/source-content.svelte',
        'components/source/source-item.svelte',
        'components/source/source-title.svelte',
        'components/source/source-quote.svelte',
        'components/source/source-pager.svelte',
        'components/source/source-description.svelte',
        'components/source/context.svelte.ts',
        'components/source/index.ts',
        'components/source/manifest.ts'
    ],
    components: ['button', 'hover-card', 'popover'],
    shared: ['utils.cn', 'utils.createContext'],
    peerDependencies: {
        '@lucide/svelte': '^1.0.0',
        cnfast: '^0.0.8',
        svelte: '^5.0.0'
    }
};
