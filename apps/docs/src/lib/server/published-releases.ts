import type { PublishedReleases } from '#lib/changelog.js';

const REGISTRY_URL = 'https://registry.npmjs.org/@sivir-ui%2fsvelte';
const TIMEOUT_MS = 3000;
const VERSION = /^\d+\.\d+\.\d+$/;

/** Used when npm cannot be reached. */
export const knownReleases: PublishedReleases = {
    '0.1.6': '2026-08-01T01:16:32.832Z',
    '0.1.8': '2026-08-01T03:57:13.491Z',
    '0.1.9': '2026-08-01T04:35:55.556Z',
    '0.2.0': '2026-08-03T01:02:07.586Z',
    '0.2.3': '2026-08-28T19:12:09.024Z',
    '0.2.4': '2026-08-28T21:15:24.529Z',
    '0.2.8': '2026-09-03T00:01:05.884Z',
    '0.2.9': '2026-09-03T22:37:15.392Z',
    '0.3.2': '2026-09-09T18:53:31.013Z',
    '0.3.3': '2026-09-30T06:26:51.859Z',
    '0.3.4': '2026-10-02T21:35:45.474Z',
    '0.3.5': '2026-10-03T08:10:29.664Z',
    '0.4.1': '2026-10-04T06:53:57.402Z',
    '0.4.3': '2026-10-04T21:37:01.659Z',
    '0.4.5': '2026-10-07T22:00:45.460Z'
};

function readReleases(body: unknown): PublishedReleases | undefined {
    if (typeof body !== 'object' || body === null || !('time' in body)) {
        return undefined;
    }

    const releases = Object.entries(body.time ?? {}).filter((entry): entry is [string, string] => {
        const [version, publishedAt] = entry;
        return (
            VERSION.test(version) &&
            typeof publishedAt === 'string' &&
            !Number.isNaN(Date.parse(publishedAt))
        );
    });

    return releases.length ? Object.fromEntries(releases) : undefined;
}

/** Reads npm rather than git tags, because a tagged release can fail to publish. */
export async function loadPublishedReleases(fetchImpl: typeof fetch): Promise<PublishedReleases> {
    try {
        const response = await fetchImpl(REGISTRY_URL, {
            signal: AbortSignal.timeout(TIMEOUT_MS)
        });

        if (!response.ok) {
            return knownReleases;
        }

        return readReleases(await response.json()) ?? knownReleases;
    } catch {
        return knownReleases;
    }
}
