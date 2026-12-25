import { error } from '@sveltejs/kit';
import { blocks } from '#lib/blocks.js';
import { blockMarkdown } from '#lib/llms.js';
import { markdownResponse } from '#lib/markdown-response.js';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
    return blocks.map((block) => {
        return { block: block.slug };
    });
};

export const GET: RequestHandler = ({ params }) => {
    const content = blockMarkdown(params.block);

    if (!content) {
        error(404, 'Block not found');
    }

    return markdownResponse(content);
};
