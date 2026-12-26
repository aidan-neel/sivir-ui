type ChangelogEntry = {
    type: string;
    content: string;
};

/** Publish time of each version on npm, keyed by version. */
export type PublishedReleases = Record<string, string>;

export type ChangelogGroup = {
    type: string;
    title: string;
    notes: string[];
};

export type ChangelogRelease = {
    id: string;
    /** Missing while the changes are not on npm. */
    version?: string;
    publishedAt?: string;
    /** Versions with their own notes that first reached npm in this release. */
    includes: string[];
    /** Versions with an LLM changelog. */
    agentNotes: string[];
    groups: ChangelogGroup[];
};

const LLM_TYPE = 'llm';

const RELEASE_GROUPS = [
    { type: 'breaking', title: 'Breaking' },
    { type: 'feature', title: 'New' },
    { type: 'fix', title: 'Fixed' },
    { type: 'docs', title: 'Docs site' }
];

const listFormat = new Intl.ListFormat('en-US');

const sources = import.meta.glob<string>('../../../../changelog/*/*.md', {
    eager: true,
    query: '?raw',
    import: 'default'
});

function changelogPath(path: string): { version: string; type: string } | undefined {
    const match = path.match(/\/changelog\/([^/]+)\/([^/]+)\.md$/);
    if (!match) {
        return undefined;
    }

    return {
        version: match[1],
        type: match[2]
    };
}

function titleFromType(type: string): string {
    return type
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function entriesFor(version: string): ChangelogEntry[] {
    return Object.entries(sources)
        .flatMap(([path, content]) => {
            const parsed = changelogPath(path);
            if (!parsed || parsed.version !== version || parsed.type === LLM_TYPE) {
                return [];
            }

            return [{ type: parsed.type, content: content.trim() }];
        })
        .sort((left, right) => left.type.localeCompare(right.type));
}

export const changelogVersions = [
    ...new Set(
        Object.keys(sources)
            .map(changelogPath)
            .flatMap((entry) => entry?.version ?? [])
    )
].sort((left, right) => right.localeCompare(left, undefined, { numeric: true }));

export const changelogLlmVersions = changelogVersions.filter((version) => {
    return Object.keys(sources).some((path) => {
        const parsed = changelogPath(path);
        return parsed?.version === version && parsed.type === LLM_TYPE;
    });
});

export function changelogLlmMarkdown(version: string): string | undefined {
    const entry = Object.entries(sources).find(([path]) => {
        const parsed = changelogPath(path);
        return parsed?.version === version && parsed.type === LLM_TYPE;
    });
    if (!entry) {
        return undefined;
    }

    const content = entry[1].trim();
    if (!content) {
        return undefined;
    }

    return [
        `# @sivir-ui/svelte ${version} LLM changelog`,
        '',
        'Context for coding agents upgrading or composing against this release. The human changelog is the short bullet list; this page covers only changes that need migration or composition detail.',
        '',
        content,
        ''
    ].join('\n');
}

export function changelogMarkdown(version: string): string | undefined {
    const entries = entriesFor(version);
    if (!entries.length) {
        return undefined;
    }

    return [
        `# @sivir-ui/svelte ${version} changelog`,
        '',
        'This document aggregates the release notes for this version. Review it before integrating or upgrading Sivir.',
        ...(changelogLlmVersions.includes(version)
            ? [
                  '',
                  `Large changes for this release have an LLM context page at [/changelog/${version}/llm.md](/changelog/${version}/llm.md).`
              ]
            : []),
        ...entries.flatMap((entry) => ['', `## ${titleFromType(entry.type)}`, '', entry.content]),
        ''
    ].join('\n');
}

function compareVersions(left: string, right: string): number {
    return left.localeCompare(right, undefined, { numeric: true });
}

function notesFrom(content: string): string[] {
    return content
        .split(/^- /m)
        .map((note) => note.trim())
        .filter(Boolean);
}

function releaseGroups(versions: string[]): ChangelogGroup[] {
    const entries = versions.flatMap(entriesFor);

    return RELEASE_GROUPS.flatMap(({ type, title }) => {
        const notes = entries
            .filter((entry) => entry.type === type)
            .flatMap((entry) => notesFrom(entry.content));

        return notes.length ? [{ type, title, notes }] : [];
    });
}

/**
 * Groups the notes by the npm release that first shipped them, newest first.
 * Versions are often written up without being published on their own, so their
 * notes belong to the next version that was.
 */
export function changelogReleases(published: PublishedReleases): ChangelogRelease[] {
    const publishedVersions = Object.keys(published).sort(compareVersions);
    const versionsByRelease = new Map<string | undefined, string[]>();

    for (const version of changelogVersions) {
        const release = publishedVersions.find((candidate) => {
            return compareVersions(candidate, version) >= 0;
        });
        versionsByRelease.set(release, [...(versionsByRelease.get(release) ?? []), version]);
    }

    return [...versionsByRelease].map(([version, versions]) => {
        return {
            id: version ? `v${version}` : 'next-release',
            version,
            publishedAt: version ? published[version] : undefined,
            includes: versions.filter((candidate) => candidate !== version).reverse(),
            agentNotes: versions.filter((candidate) => changelogLlmVersions.includes(candidate)),
            groups: releaseGroups(versions)
        };
    });
}

export function releaseTitle(release: ChangelogRelease): string {
    return release.version ?? 'Next release';
}

/** For example "Includes 0.3.0 and 0.3.1", or nothing when the release stands alone. */
export function releaseContents(release: ChangelogRelease): string | undefined {
    if (!release.includes.length) {
        return undefined;
    }

    return `Includes ${listFormat.format(release.includes)}`;
}

export function changelogDocsMarkdown(published: PublishedReleases): string {
    return changelogReleases(published)
        .flatMap((release) => {
            const status = release.publishedAt
                ? `Published ${release.publishedAt.slice(0, 10)}`
                : 'Not on npm yet';
            const summary = [status, releaseContents(release)].filter(Boolean).join('. ');

            return [
                `## ${releaseTitle(release)}`,
                '',
                `${summary}.`,
                '',
                ...release.groups.flatMap((group) => {
                    return [
                        `### ${group.title}`,
                        '',
                        ...group.notes.map((note) => `- ${note}`),
                        ''
                    ];
                })
            ];
        })
        .join('\n')
        .trim();
}
