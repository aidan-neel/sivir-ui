import { error } from '@sveltejs/kit';
import { findBlock } from '#lib/blocks.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params, url }) => {
    const block = findBlock(params.block);

    if (!block) {
        error(404, 'Block not found');
    }

    return {
        block,
        still: url.searchParams.has('still')
    };
};
