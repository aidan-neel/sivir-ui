import type { FileDiffLine } from '@sivir-ui/svelte/components/file-diff';

export type ToolStage = 'finished' | 'running' | 'approval' | 'failed';

export type ToolSettings = {
    stage: ToolStage;
    icons: boolean;
};

export const toolDefaults: ToolSettings = {
    stage: 'finished',
    icons: true
};

export const toolStages: {
    value: ToolStage;
    label: string;
}[] = [
    {
        value: 'finished',
        label: 'Done'
    },
    {
        value: 'running',
        label: 'Working'
    },
    {
        value: 'approval',
        label: 'Approval'
    },
    {
        value: 'failed',
        label: 'Failed'
    }
];

export const toolDiff: FileDiffLine[] = [
    {
        type: 'context',
        oldLineNumber: 18,
        newLineNumber: 18,
        content: 'export function mergeCarts(guest, saved) {'
    },
    {
        type: 'remove',
        oldLineNumber: 19,
        content: '  return { ...saved, items: join(guest, saved) };'
    },
    {
        type: 'add',
        newLineNumber: 19,
        content: '  return {'
    },
    {
        type: 'add',
        newLineNumber: 20,
        content: '    ...saved,'
    },
    {
        type: 'add',
        newLineNumber: 21,
        content: '    items: join(guest, saved),'
    },
    {
        type: 'add',
        newLineNumber: 22,
        content: '    code: guest.code ?? saved.code'
    },
    {
        type: 'add',
        newLineNumber: 23,
        content: '  };'
    },
    {
        type: 'context',
        oldLineNumber: 20,
        newLineNumber: 24,
        content: '}'
    }
];

export const toolFailure = [
    '✓ keeps the guest code after sign-in',
    '✗ applies the code to the merged total',
    '  expected 5400, received 6000'
].join('\n');

/** The call a stage starts with open, so its detail is visible. */
export function toolSelection(stage: ToolStage) {
    if (stage === 'finished') {
        return 'edit';
    }
    if (stage === 'failed') {
        return 'test';
    }

    return undefined;
}

const iconNames = {
    search: 'Search',
    file: 'FileText',
    pencil: 'Pencil',
    terminal: 'Terminal',
    shield: 'Shield'
};

type IconName = keyof typeof iconNames;

const iconPaths: Record<IconName, string> = {
    search: 'search',
    file: 'file-text',
    pencil: 'pencil',
    terminal: 'terminal',
    shield: 'shield'
};

function call(settings: ToolSettings, props: string, icon: IconName, body = '') {
    const iconProp = settings.icons ? ` icon={${icon}}` : '';

    if (!body) {
        return `        <Tool.Call ${props}${iconProp} />`;
    }

    return `        <Tool.Call ${props}${iconProp}>
            ${body}
        </Tool.Call>`;
}

function stageCalls(settings: ToolSettings) {
    const test = 'target="bun test checkout"';

    if (settings.stage === 'running') {
        return [call(settings, `action="Running" ${test} state="running"`, 'terminal')];
    }
    if (settings.stage === 'failed') {
        return [call(settings, `value="test" action="Ran" ${test} state="error"`, 'terminal')];
    }
    if (settings.stage === 'approval') {
        return [
            call(settings, `action="Ran" ${test}`, 'terminal'),
            call(settings, 'action="Push" target="fix/guest-discount" state="approval"', 'shield'),
            `        <Tool.Actions>
            <Button>Allow</Button>
            <Button variant="ghost">Deny</Button>
        </Tool.Actions>`
        ];
    }

    return [call(settings, `action="Ran" ${test}`, 'terminal')];
}

function stageDetails(settings: ToolSettings) {
    const edit = `    <Tool.Detail value="edit">
        <FileDiff.Root lang="ts">
            <FileDiff.Content>
                {#each diff as line, index (index)}
                    <FileDiff.Row
                        type={line.type}
                        oldLine={line.oldLineNumber}
                        newLine={line.newLineNumber}
                        code={line.content}
                    />
                {/each}
            </FileDiff.Content>
        </FileDiff.Root>
    </Tool.Detail>`;

    if (settings.stage !== 'failed') {
        return edit;
    }

    return `${edit}
    <Tool.Detail value="test">
        <Tool.Output>
            <pre class="font-mono text-xs leading-5">{output}</pre>
        </Tool.Output>
    </Tool.Detail>`;
}

function iconSetup(settings: ToolSettings) {
    if (!settings.icons) {
        return {
            imports: '',
            snippets: ''
        };
    }

    const names = (Object.keys(iconNames) as IconName[]).filter((name) => {
        return name !== 'shield' || settings.stage === 'approval';
    });
    const imports = names
        .map((name) => {
            return `    import ${iconNames[name]} from '@lucide/svelte/icons/${iconPaths[name]}';\n`;
        })
        .sort()
        .join('');
    const snippets = names
        .map((name) => {
            return `{#snippet ${name}()}<${iconNames[name]} />{/snippet}`;
        })
        .join('\n');

    return {
        imports,
        snippets: `${snippets}\n\n`
    };
}

export function toolCode(settings: ToolSettings) {
    const { imports, snippets } = iconSetup(settings);
    const selection = toolSelection(settings.stage);
    const rootProps = [
        settings.stage === 'running' ? 'running' : 'duration={48}',
        'bind:value={selected}',
        'class="w-full max-w-2xl"'
    ].join(' ');
    const buttonImport =
        settings.stage === 'approval'
            ? "    import { Button } from '@sivir-ui/svelte/components/button';\n"
            : '';
    const output =
        settings.stage === 'failed'
            ? `
    const output = [
${toolFailure
    .split('\n')
    .map((line) => {
        return `        '${line}'`;
    })
    .join(',\n')}
    ].join('\\n');`
            : '';
    const calls = [
        call(settings, 'action="Searched" target="mergeCarts("', 'search'),
        call(settings, 'action="Read" target="cart.ts, merge-carts.ts" count={2}', 'file'),
        call(
            settings,
            'value="edit" action="Edited" target="merge-carts.ts"',
            'pencil',
            '<FileDiff.PlusMinus additions={5} deletions={1} />'
        ),
        ...stageCalls(settings)
    ].join('\n');

    return `<script lang="ts">
${imports}${buttonImport}    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import { diff } from './merge-carts-diff';

    let selected = $state<string | undefined>(${selection ? `'${selection}'` : ''});${output}
</script>

${snippets}<Tool.Root ${rootProps}>
    <Tool.Strip>
${calls}${settings.stage === 'approval' ? '' : '\n        <Tool.Time />'}
    </Tool.Strip>
${stageDetails(settings)}
</Tool.Root>
`;
}

export function changedToolProps(settings: ToolSettings) {
    const keys = Object.keys(toolDefaults) as (keyof ToolSettings)[];

    return keys.filter((key) => {
        return settings[key] !== toolDefaults[key];
    }).length;
}
