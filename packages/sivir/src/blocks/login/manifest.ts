import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'login',
    version: '1.0.0',
    visibility: 'public',
    description:
        'Sign-in page with Google and GitHub, email and password, field errors, and a pending state.',
    files: [
        'blocks/login/login.svelte',
        'blocks/login/login-form.svelte',
        'blocks/login/login-providers.svelte',
        'blocks/login/google-logo.svelte',
        'blocks/login/github-logo.svelte',
        'blocks/login/index.ts',
        'blocks/login/manifest.ts'
    ],
    components: ['button', 'input', 'label', 'typography'],
    shared: [],
    peerDependencies: {
        svelte: '^5.0.0'
    }
};
