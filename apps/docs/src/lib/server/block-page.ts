import { error } from '@sveltejs/kit';
import { blockFiles } from '#lib/block-sources.js';
import { findBlock } from '#lib/blocks.js';

export function loadBlockPage(slug: string) {
    const block = findBlock(slug);

    if (!block) {
        error(404, 'Block not found');
    }

    return {
        block,
        files: blockFiles(slug)
    };
}
