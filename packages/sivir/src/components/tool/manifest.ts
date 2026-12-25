import type { Manifest } from '@sivir-ui/svelte/_manifest/types';

/**
 * Version history:
 *   4.0.0:
 *           - Show a run as one strip of tiles. Strip, Actions, Time, and
 *             Detail replace Trigger and Content.
 *           - Root takes `value` and `onValueChange` in place of `open`,
 *             `onOpenChange`, and `onOpenChangeComplete`.
 *           - Calls are icons until selected, take `value`, `count`, and an
 *             `approval` state, and use children for a short result. Details
 *             move to Detail.
 *           - Input and Output show a label only when given one.
 *   3.0.0:
 *           - Match Reasoning. Root takes `running` instead of `state`, measures
 *             elapsed time, opens when `running` turns on, and accepts a
 *             restored `duration` in seconds.
 *           - Trigger takes `status`, `summary`, and an optional `icon` snippet
 *             in place of `title` and the string `duration`. The label
 *             shimmers and crossfades like Reasoning's.
 *           - Calls sit on a rail with an optional `icon` snippet, shimmer
 *             their action while running, and blur in as they arrive. Calls
 *             drop the string `duration`.
 *   2.0.0:
 *           - Compose from Root, Trigger, Content, and Call instead of Root props
 *             and Item. Root drops `name`, `duration`, `variant`, and `trigger`.
 *           - Default `open` to `false`, keep content mounted after its first open,
 *             and animate it with a grid-rows transition behind a left rail.
 *           - Replace Item with Call rows that align actions and targets in shared
 *             columns and can expand to show Input and Output.
 */
export const manifest: Manifest = {
    name: 'tool',
    version: '4.0.0',
    visibility: 'public',
    description:
        'A run of AI tool calls as one strip of icon tiles. Running, failed, and approval calls spell themselves out, finished calls shrink to an icon that names itself on hover, and a selected call widens and opens its Detail below. Actions holds approval buttons, and Time shows how long the run took.',
    files: [
        'components/tool/tool.svelte',
        'components/tool/tool-strip.svelte',
        'components/tool/tool-call.svelte',
        'components/tool/tool-actions.svelte',
        'components/tool/tool-time.svelte',
        'components/tool/tool-detail.svelte',
        'components/tool/tool-input.svelte',
        'components/tool/tool-output.svelte',
        'components/tool/context.svelte.ts',
        'components/tool/index.ts',
        'components/tool/manifest.ts'
    ],
    components: ['spinner', 'tooltip'],
    shared: ['utils.cn', 'utils.createContext', 'transition'],
    peerDependencies: {
        cnfast: '^0.0.8',
        svelte: '^5.0.0',
        'tailwind-merge': '^3.0.0'
    }
};
