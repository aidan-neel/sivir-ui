import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export type BlockFile = {
    name: string;
    lang: 'svelte' | 'ts';
    code: string;
};

const blocksRoot = '../../../../packages/sivir/src/blocks';
const manifests = import.meta.glob<{ manifest: Manifest }>(
    '../../../../packages/sivir/src/blocks/*/manifest.ts',
    {
        eager: true
    }
);
const sources = import.meta.glob<string>('../../../../packages/sivir/src/blocks/*/*.{svelte,ts}', {
    eager: true,
    query: '?raw',
    import: 'default'
});

export function blockManifest(slug: string): Manifest {
    const entry = manifests[`${blocksRoot}/${slug}/manifest.ts`];

    if (!entry) {
        throw new Error(`Missing packages/sivir/src/blocks/${slug}/manifest.ts`);
    }

    return entry.manifest;
}

/** The block's files as `sivir add` writes them with the default import alias. */
export function blockFiles(slug: string): BlockFile[] {
    const prefix = `blocks/${slug}/`;

    return blockManifest(slug)
        .files.filter((file) => {
            return file !== `${prefix}manifest.ts`;
        })
        .map((file) => {
            const name = file.slice(prefix.length);
            const source = sources[`${blocksRoot}/${slug}/${name}`];

            if (source === undefined) {
                throw new Error(`Missing packages/sivir/src/${file}`);
            }

            return {
                name,
                lang: name.endsWith('.svelte') ? 'svelte' : 'ts',
                code: source.replaceAll('@sivir-ui/svelte/', '$lib/sivir/').trimEnd()
            };
        });
}
