import type { FileDiffTheme } from '@sivir-ui/svelte/components/file-diff';

export type FileDiffSettings = {
    showLineNumbers: boolean;
    theme: FileDiffTheme;
};

export const fileDiffDefaults: FileDiffSettings = {
    showLineNumbers: true,
    theme: 'sivir'
};

const LINE_WIDTH = 100;

function rootProps(settings: FileDiffSettings) {
    const props = ['file="src/auth.ts"', 'lang="ts"', '{diff}'];

    if (!settings.showLineNumbers) {
        props.push('showLineNumbers={false}');
    }
    if (settings.theme !== fileDiffDefaults.theme) {
        props.push(`theme="${settings.theme}"`);
    }

    return props;
}

function rootTag(settings: FileDiffSettings) {
    const props = rootProps(settings);
    const inline = `<FileDiff.Root ${props.join(' ')} />`;

    if (inline.length <= LINE_WIDTH) {
        return inline;
    }

    const stacked = props
        .map((prop) => {
            return `    ${prop}`;
        })
        .join('\n');

    return `<FileDiff.Root\n${stacked}\n/>`;
}

export function fileDiffCode(settings: FileDiffSettings) {
    return `<script lang="ts">
    import type { FileDiffLine } from '@sivir-ui/svelte/components/file-diff';
    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';

    const diff: FileDiffLine[] = [
        {
            type: 'context',
            oldLineNumber: 12,
            newLineNumber: 12,
            content: 'export function getToken() {'
        },
        {
            type: 'remove',
            oldLineNumber: 13,
            content: '  return localStorage.token;'
        },
        {
            type: 'add',
            newLineNumber: 13,
            content: '  const t = cookies.get("session");'
        },
        {
            type: 'add',
            newLineNumber: 14,
            content: '  if (!t) throw new Error("no session");'
        },
        {
            type: 'add',
            newLineNumber: 15,
            content: '  return t;'
        },
        {
            type: 'context',
            oldLineNumber: 14,
            newLineNumber: 16,
            content: '}'
        }
    ];
</script>

${rootTag(settings)}
`;
}

export function changedFileDiffProps(settings: FileDiffSettings) {
    const keys = Object.keys(fileDiffDefaults) as (keyof FileDiffSettings)[];

    return keys.filter((key) => {
        return settings[key] !== fileDiffDefaults[key];
    }).length;
}
