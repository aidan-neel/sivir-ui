import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'message',
    version: '2.0.0',
    visibility: 'public',
    description: 'Conversation messages with a signature row, hover actions and an inline editor.',
    files: [
        'components/message/message.svelte',
        'components/message/message-content.svelte',
        'components/message/message-actions.svelte',
        'components/message/message-signature.svelte',
        'components/message/message-editor.svelte',
        'components/message/message-icon.svelte',
        'components/message/context.svelte.ts',
        'components/message/index.ts',
        'components/message/manifest.ts'
    ],
    components: ['_internal/rolling-text', 'button'],
    shared: ['utils.cn', 'utils.createContext'],
    peerDependencies: {
        cnfast: '^0.0.8',
        svelte: '^5.0.0',
        'tailwind-merge': '^3.0.0'
    }
};
