import type { MessageStatus } from '@sivir-ui/svelte/components/message';

export type MessageSettings = {
    status: MessageStatus;
    timestamp: boolean;
    avatar: boolean;
};

export const messageDefaults: MessageSettings = {
    status: 'idle',
    timestamp: true,
    avatar: true
};

export const messagePrompt = 'Is the new release safe to keep?';

export const messageReply =
    'Yes. The error rate is 0.02%, the same as before the release, and p95 latency is 28 ms lower.';

const actionLines = [
    '            <Message.Actions>',
    '                <CopyButton text={reply} label="Copy reply" />',
    '                <Button variant="ghost" size="icon" aria-label="Try again">',
    '                    <RotateCcw />',
    '                </Button>',
    '                <Button variant="ghost" size="icon" aria-label="Good reply">',
    '                    <ThumbsUp />',
    '                </Button>',
    '                <Button variant="ghost" size="icon" aria-label="Bad reply">',
    '                    <ThumbsDown />',
    '                </Button>',
    '            </Message.Actions>'
];

const resumeLines = [
    '            {#snippet action()}',
    '                <Button',
    '                    size="sm"',
    '                    class="bg-foreground text-background shadow-none hover:bg-foreground/85"',
    '                >',
    '                    Continue',
    '                </Button>',
    '            {/snippet}'
];

const avatarLines = [
    '            {#snippet avatar()}',
    '                <img src="/avatars/ada.svg" alt="" />',
    '            {/snippet}'
];

const importLines: Record<MessageStatus, string[]> = {
    idle: [
        "    import RotateCcw from '@lucide/svelte/icons/rotate-ccw';",
        "    import ThumbsDown from '@lucide/svelte/icons/thumbs-down';",
        "    import ThumbsUp from '@lucide/svelte/icons/thumbs-up';",
        "    import { Button } from '@sivir-ui/svelte/components/button';",
        "    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';"
    ],
    streaming: [],
    error: ["    import { Button } from '@sivir-ui/svelte/components/button';"]
};

function signatureLines(settings: MessageSettings) {
    const timestamp = settings.timestamp ? ' timestamp="2:31 PM"' : '';
    const children = [
        ...(settings.avatar ? avatarLines : []),
        ...(settings.status === 'idle' ? actionLines : []),
        ...(settings.status === 'error' ? resumeLines : [])
    ];

    if (children.length === 0) {
        return [`        <Message.Signature name="Ada"${timestamp} />`];
    }
    return [
        `        <Message.Signature name="Ada"${timestamp}>`,
        ...children,
        '        </Message.Signature>'
    ];
}

export function messageCode(settings: MessageSettings) {
    const status = settings.status === messageDefaults.status ? '' : ` status="${settings.status}"`;

    return `<script lang="ts">
${importLines[settings.status].join('\n')}
    import * as Message from '@sivir-ui/svelte/components/message';

    const reply =
        '${messageReply}';
</script>

<div class="space-y-7">
    <Message.Root from="user">
        <Message.Content>${messagePrompt}</Message.Content>
    </Message.Root>
    <Message.Root from="assistant"${status}>
        <Message.Content>{reply}</Message.Content>
${signatureLines(settings).join('\n')}
    </Message.Root>
</div>
`.replace('<script lang="ts">\n\n', '<script lang="ts">\n');
}

export function changedMessageProps(settings: MessageSettings) {
    const keys = Object.keys(messageDefaults) as (keyof MessageSettings)[];

    return keys.filter((key) => {
        return settings[key] !== messageDefaults[key];
    }).length;
}
