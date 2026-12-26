import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

export const manifest: Manifest = {
    name: 'question',
    version: '2.0.0',
    visibility: 'public',
    description:
        'Agent question that takes the place of the composer, with single-choice, multiple-choice, and written answers.',
    files: [
        'components/question/question.svelte',
        'components/question/question-content.svelte',
        'components/question/question-title.svelte',
        'components/question/question-description.svelte',
        'components/question/question-options.svelte',
        'components/question/question-option.svelte',
        'components/question/question-other.svelte',
        'components/question/question-input.svelte',
        'components/question/question-progress.svelte',
        'components/question/question-error.svelte',
        'components/question/question-answers.svelte',
        'components/question/question-actions.svelte',
        'components/question/question-cancel.svelte',
        'components/question/question-submit.svelte',
        'components/question/context.svelte.ts',
        'components/question/step-transition.ts',
        'components/question/index.ts',
        'components/question/manifest.ts'
    ],
    components: ['button', 'spinner', 'textarea'],
    shared: ['utils.cn', 'utils.createContext', 'transition'],
    peerDependencies: {
        '@lucide/svelte': '^1.7.0',
        cnfast: '^0.0.8',
        svelte: '^5.0.0',
        'tailwind-merge': '^3.0.0'
    },
    role: ['form', 'group'],
    tier: 'tier-2'
};
