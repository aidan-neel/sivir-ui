import type { AgentCall, AgentChangedFile } from '@sivir-ui/svelte/blocks/agent';

const limiterFile = 'src/lib/rate-limit.ts';
const testCommand = 'bun test rate-limit';

export const request =
    'Our API lets a sixth request through even though the limit is 5 a minute. Can you fix it?';

export const thought =
    'Five requests a minute means the sixth should get a 429, so the limiter is probably off by one. I’ll find where it counts hits in the window and check the tests before changing anything.';

export const thoughtDuration = 2;

export const calls: AgentCall[] = [
    {
        id: 'search',
        kind: 'search',
        target: 'rateLimit(',
        status: 'complete'
    },
    {
        id: 'read-limiter',
        kind: 'read',
        target: limiterFile,
        status: 'complete'
    },
    {
        id: 'read-tests',
        kind: 'read',
        target: 'src/lib/rate-limit.test.ts',
        status: 'complete'
    },
    {
        id: 'edit-limit',
        kind: 'edit',
        target: limiterFile,
        status: 'complete',
        lang: 'ts',
        diff: [
            {
                type: 'context',
                oldLineNumber: 10,
                newLineNumber: 10,
                content: '  const hits = store.get(key) ?? [];'
            },
            {
                type: 'context',
                oldLineNumber: 11,
                newLineNumber: 11,
                content: '  const recent = hits.filter((at) => now - at < WINDOW_MS);'
            },
            {
                type: 'remove',
                oldLineNumber: 12,
                content: '  if (recent.length > LIMIT) {'
            },
            {
                type: 'add',
                newLineNumber: 12,
                content: '  if (recent.length >= LIMIT) {'
            },
            {
                type: 'context',
                oldLineNumber: 13,
                newLineNumber: 13,
                content: '    return { allowed: false };'
            }
        ]
    },
    {
        id: 'test-failed',
        kind: 'run',
        target: testCommand,
        status: 'error',
        output: [
            '✓ allows 5 requests a minute',
            '✓ rejects the 6th request',
            '✗ drops hits older than the window',
            '  expected 1 stored hit, received 6',
            '',
            '2 pass, 1 fail'
        ].join('\n')
    },
    {
        id: 'edit-prune',
        kind: 'edit',
        target: limiterFile,
        status: 'complete',
        lang: 'ts',
        diff: [
            {
                type: 'context',
                oldLineNumber: 14,
                newLineNumber: 14,
                content: '  }'
            },
            {
                type: 'remove',
                oldLineNumber: 15,
                content: '  store.set(key, [...hits, now]);'
            },
            {
                type: 'add',
                newLineNumber: 15,
                content: '  store.set(key, [...recent, now]);'
            },
            {
                type: 'context',
                oldLineNumber: 16,
                newLineNumber: 16,
                content: '  return { allowed: true };'
            }
        ]
    },
    {
        id: 'test-passed',
        kind: 'run',
        target: testCommand,
        status: 'complete',
        output: [
            '✓ allows 5 requests a minute',
            '✓ rejects the 6th request',
            '✓ drops hits older than the window',
            '',
            '3 pass, 0 fail'
        ].join('\n')
    }
];

export const answer = [
    'Fixed. The limiter only blocked a request when the window already held more than 5 hits, so the sixth still got through. It now blocks as soon as the window is full.',
    'The tests also caught a second bug: expired hits were never dropped, so each key’s list kept growing. The limiter now keeps only the hits inside the window, and all 3 tests pass.'
];

export const changedFiles: AgentChangedFile[] = [
    {
        file: limiterFile,
        additions: 2,
        deletions: 2
    }
];
