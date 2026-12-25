import { changelogReleases } from '#lib/changelog.js';
import { loadPublishedReleases } from '#lib/server/published-releases.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
    return { releases: changelogReleases(await loadPublishedReleases(fetch)) };
};
