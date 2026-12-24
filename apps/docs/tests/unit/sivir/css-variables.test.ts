import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const sourceRoot = resolve(process.cwd(), '../../packages/sivir/src');
const componentsRoot = join(sourceRoot, 'components');

/** Set by component code at runtime or through scoped utility classes, never by ui.css. */
const RUNTIME_VARIABLES = [
    '--code-block-gutter',
    '--code-block-line-height',
    '--code-block-padding-x',
    '--code-block-padding-y',
    '--code-block-max-height',
    '--command-top',
    '--file-diff-line-height',
    '--file-diff-max-height',
    '--navigation-menu-viewport-height',
    '--navigation-menu-viewport-width',
    '--navigation-menu-viewport-x',
    '--navigation-menu-viewport-y',
    '--picker-hue',
    '--popover-trigger-width',
    '--sivir-viewport-center',
    '--sivir-viewport-height',
    '--sivir-viewport-top',
    '--tag-input-chip',
    '--tag-input-chip-shadow',
    '--thumb-bg'
];

type Reference = {
    file: string;
    line: number;
    name: string;
};

function sourceFiles(directory: string, extension: RegExp): string[] {
    return readdirSync(directory, {
        recursive: true,
        encoding: 'utf8'
    })
        .filter((file) => extension.test(file))
        .map((file) => join(directory, file));
}

/** `var(--name)` and Tailwind's `utility-(--name)`, both without a fallback. */
function unguardedReferences(file: string, source: string): Reference[] {
    const pattern = /(?:\bvar|-)\(\s*(--[\w-]+)\s*\)/g;
    return source.split('\n').flatMap((text, index) =>
        Array.from(text.matchAll(pattern), (match) => ({
            file,
            line: index + 1,
            name: match[1]
        }))
    );
}

function declaredVariables(css: string): Set<string> {
    return new Set(Array.from(css.matchAll(/(?:^|[\s;{])(--[\w-]+)\s*:/g), (match) => match[1]));
}

function undefinedReferences(file: string, source: string, defined: Set<string>): string[] {
    return unguardedReferences(file, source)
        .filter((reference) => !defined.has(reference.name))
        .map((reference) => `${reference.file}:${reference.line} ${reference.name}`);
}

const defined = new Set([
    ...declaredVariables(readFileSync(join(sourceRoot, 'ui.css'), 'utf8')),
    ...RUNTIME_VARIABLES
]);

describe('component CSS variables', () => {
    it('reference only variables that ui.css or the runtime defines', () => {
        const undefinedVariables = sourceFiles(componentsRoot, /\.svelte$/).flatMap((file) =>
            undefinedReferences(file, readFileSync(file, 'utf8'), defined)
        );

        expect(undefinedVariables).toEqual([]);
    });

    it('allowlist only variables that package source sets', () => {
        const source = sourceFiles(sourceRoot, /\.(?:svelte|ts)$/)
            .map((file) => readFileSync(file, 'utf8'))
            .join('\n');
        const unset = RUNTIME_VARIABLES.filter((name) => {
            const setter = new RegExp(`(?:style:|\\[|[;"'\`\\s])${name}['"]?\\s*[:=,]`);
            return !setter.test(source);
        });

        expect(unset).toEqual([]);
    });

    it('flags an undefined variable nested inside a fallback', () => {
        const source =
            'max-h-[var(--popover-available-height,calc(100vh-2*var(--not-a-real-margin)))]';

        expect(undefinedReferences('example.svelte', source, defined)).toEqual([
            'example.svelte:1 --not-a-real-margin'
        ]);
    });

    it('flags the Tailwind shorthand and accepts a reference with a fallback', () => {
        const source = 'origin-(--not-real) h-[var(--also-not-real,1rem)]';

        expect(undefinedReferences('example.svelte', source, defined)).toEqual([
            'example.svelte:1 --not-real'
        ]);
    });
});
