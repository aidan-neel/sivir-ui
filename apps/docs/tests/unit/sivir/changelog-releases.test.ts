import { describe, expect, it } from 'vitest';
import { changelogReleases, changelogVersions, releaseContents } from '#lib/changelog.js';
import { knownReleases, loadPublishedReleases } from '#lib/server/published-releases.js';

function respondWith(body: unknown, status = 200): typeof fetch {
    return async () => new Response(JSON.stringify(body), { status });
}

describe('changelog releases', () => {
    it('lists a version that never reached npm under the release that shipped it', () => {
        const releases = changelogReleases(knownReleases);
        const release = releases.find((candidate) => candidate.version === '0.3.2');

        expect(releases.map((candidate) => candidate.version)).not.toContain('0.3.1');
        expect(release?.includes).toEqual(['0.3.0', '0.3.1']);
        expect(release && releaseContents(release)).toBe('Includes 0.3.0 and 0.3.1');
        expect(release?.publishedAt).toBe(knownReleases['0.3.2']);
    });

    it('keeps versions newer than npm in the next release', () => {
        const [next, latest] = changelogReleases({ '0.4.5': knownReleases['0.4.5'] });

        expect(next.id).toBe('next-release');
        expect(next.publishedAt).toBeUndefined();
        expect(next.includes).toContain('0.4.6');
        expect(latest.version).toBe('0.4.5');
    });

    it('accounts for every written version once', () => {
        const listed = changelogReleases(knownReleases).flatMap((release) => {
            return release.version ? [...release.includes, release.version] : release.includes;
        });

        expect(listed.sort()).toEqual([...changelogVersions].sort());
    });

    it('reads stable versions from npm', async () => {
        const time = {
            created: '2026-08-01T00:00:00.000Z',
            '1.0.0': '2027-01-01T00:00:00.000Z',
            '1.1.0-beta.1': '2027-01-02T00:00:00.000Z',
            '1.2.0': 'not a date'
        };

        expect(await loadPublishedReleases(respondWith({ time }))).toEqual({
            '1.0.0': '2027-01-01T00:00:00.000Z'
        });
    });

    it('falls back to the known releases when npm is unusable', async () => {
        const offline: typeof fetch = async () => {
            throw new Error('offline');
        };

        expect(await loadPublishedReleases(offline)).toBe(knownReleases);
        expect(await loadPublishedReleases(respondWith({}, 500))).toBe(knownReleases);
        expect(await loadPublishedReleases(respondWith({ time: {} }))).toBe(knownReleases);
    });
});
