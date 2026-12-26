import { changelogDocsMarkdown } from '#lib/changelog.js';
import { markdownResponse } from '#lib/markdown-response.js';
import { loadPublishedReleases } from '#lib/server/published-releases.js';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ fetch }) => {
    const content = changelogDocsMarkdown(await loadPublishedReleases(fetch));

    return markdownResponse(`# Changelog\n\n${content}\n`);
};
