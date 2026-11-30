import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { compile, parse } from 'svelte/compiler';
import { describe, expect, it } from 'vitest';
import type { ComponentSlug } from '#lib/component-anatomy.js';
import { usageSnippets } from '#lib/component-sources.js';
import { components } from '#lib/components.js';
import { componentMarkdown } from '#lib/llms.js';

const docsRoot = process.cwd();
const routesDir = resolve(docsRoot, 'src/routes/docs/components');
const escapedClose = '<\\/script>';
const escapeRule = 'lint/suspicious/noUselessEscapeInString';
const slugs = components as readonly ComponentSlug[];

const installedPackages = new Set(installedDependencies());

type AstNode = { type: string; [key: string]: unknown };

function pagePath(slug: string): string {
    return resolve(routesDir, slug, '+page.svelte');
}

function readPage(slug: string): string {
    return readFileSync(pagePath(slug), 'utf8');
}

function installedDependencies(): string[] {
    const manifest = JSON.parse(readFileSync(resolve(docsRoot, 'package.json'), 'utf8'));
    return Object.keys({ ...manifest.dependencies, ...manifest.devDependencies });
}

/** Packages Vite's dependency scan reads from a page script, where it also matches template strings. */
function scannedPackages(source: string): string[] {
    const script = source.slice(0, source.indexOf('</script>'));
    const imports = script.matchAll(
        /^\s*import(?!\s+type\b)(?:[\w*{}\s,]+from)?\s*['"]([^'"]+)['"]/gm
    );
    return [...imports]
        .map((match) => match[1] ?? '')
        .filter((specifier) => /^[@\w]/.test(specifier))
        .map((specifier) => {
            const depth = specifier.startsWith('@') ? 2 : 1;
            return specifier.split('/').slice(0, depth).join('/');
        });
}

function children(node: unknown): unknown[] {
    if (Array.isArray(node)) return node;
    if (node && typeof node === 'object') return Object.values(node);
    return [];
}

function collect(node: unknown, match: (node: AstNode) => boolean, found: AstNode[] = []) {
    if (node && typeof node === 'object' && 'type' in node && match(node as AstNode)) {
        found.push(node as AstNode);
    }
    for (const child of children(node)) collect(child, match, found);
    return found;
}

function attribute(node: AstNode, name: string) {
    const attributes = node.attributes as { type: string; name: string; value: unknown }[];
    return attributes.find((entry) => entry.type === 'Attribute' && entry.name === name)?.value;
}

function staticAttribute(node: AstNode, name: string): string | undefined {
    const value = attribute(node, name);
    if (!Array.isArray(value)) return undefined;
    return value.map((part: { data?: string }) => part.data ?? '').join('');
}

function text(node: AstNode): string {
    return collect(node.fragment, (child) => child.type === 'Text')
        .map((child) => child.data as string)
        .join('')
        .replace(/\s+/g, ' ')
        .trim();
}

type TemplateLiteral = { expressions: unknown[]; quasis: { value: { cooked: string } }[] };

function cooked(node: unknown): string | undefined {
    const literal = node as TemplateLiteral & { type: string };
    if (literal?.type !== 'TemplateLiteral' || literal.expressions.length > 0) return undefined;
    return literal.quasis[0]?.value.cooked;
}

/** Template-literal constants in the page's instance script, by name. */
function scriptTemplates(root: AstNode): Map<string, string> {
    const templates = new Map<string, string>();
    const declarators = collect(root.instance, (node) => node.type === 'VariableDeclarator');
    for (const declarator of declarators) {
        const id = declarator.id as { type: string; name: string };
        const value = cooked(declarator.init);
        if (id.type === 'Identifier' && value !== undefined) templates.set(id.name, value);
    }
    return templates;
}

type PageStructure = {
    sections: string[];
    headings: string[];
    snippets: Record<string, string[]>;
    components: string[];
};

/** Reads a page through the Svelte parser so strings inside snippets are never mistaken for markup. */
function pageStructure(slug: string): PageStructure {
    const root = parse(readPage(slug), { modern: true }) as unknown as AstNode;
    const templates = scriptTemplates(root);
    const sectionNodes = collect(
        root.fragment,
        (node) => node.type === 'RegularElement' && node.name === 'section'
    );
    const snippets: Record<string, string[]> = {};
    for (const section of sectionNodes) {
        const id = staticAttribute(section, 'id') ?? '';
        const blocks = collect(section, (node) => node.type === 'Component')
            .filter((node) => node.name === 'CodeBlock')
            .map((node) => {
                const expression = (attribute(node, 'code') as { expression?: AstNode })
                    ?.expression;
                if (expression?.type === 'Identifier') {
                    return templates.get(expression.name as string);
                }
                return cooked(expression);
            });
        snippets[id] = blocks.map((code) => {
            if (code === undefined) {
                throw new Error(
                    `${slug}: a CodeBlock in #${id} must use a static template literal so llms.ts can export it.`
                );
            }
            return code.trim();
        });
    }

    const componentNodes = collect(root.fragment, (node) => node.type === 'Component');
    return {
        sections: sectionNodes.map((node) => staticAttribute(node, 'id') ?? ''),
        headings: componentNodes
            .filter((node) => node.name === 'Typography.H2')
            .map((node) => text(node)),
        snippets,
        components: componentNodes.map((node) => node.name as string)
    };
}

function splitSnippet(code: string) {
    const end = code.indexOf('</script>');
    return { script: code.slice(0, end), markup: end < 0 ? code : code.slice(end) };
}

function exampleNames(slug: string): string[] {
    const dir = resolve(routesDir, slug, 'examples');
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
        .filter((name) => name.endsWith('.svelte'))
        .map((name) => name.replace(/\.svelte$/, ''));
}

function filesNamed(dir: string, name: string): string[] {
    return readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter(
        (path) => path.split(/[\\/]/).at(-1) === name
    );
}

describe('component docs standardization', () => {
    it('documents every component', () => {
        const routeSlugs = readdirSync(routesDir, { withFileTypes: true })
            .filter((entry) => entry.isDirectory() && !entry.name.startsWith('['))
            .map((entry) => entry.name)
            .sort();

        expect(routeSlugs).toEqual([...slugs].sort());
        expect(slugs.length).toBeGreaterThan(0);
    });

    it('keeps the generated API reference in sync with the package source', () => {
        const run = () =>
            execFileSync('bun', ['scripts/generate-component-api.ts', '--check'], {
                cwd: docsRoot,
                encoding: 'utf8',
                stdio: 'pipe'
            });

        expect(run).not.toThrow();
    }, 60_000);

    it('keeps no legacy playground previews', () => {
        expect(filesNamed(routesDir, 'preview.svelte')).toEqual([]);
    });

    describe.each(slugs)('%s page', (slug) => {
        const source = readPage(slug);
        const page = pageStructure(slug);
        const sectionSnippets = (id: string) => page.snippets[id] ?? [];

        it('loads its own doc metadata', () => {
            expect(source).toContain(`getComponentDocMeta('${slug}')`);
        });

        it('imports only installed packages, so the dev dependency scan resolves them', () => {
            const missing = scannedPackages(source).filter((name) => !installedPackages.has(name));

            expect(missing).toEqual([]);
        });

        it('uses the canonical sections and headings', () => {
            const composition = page.sections.includes('composition');
            const sections = ['hero', 'installation', 'usage'];
            const headings = ['Installation', 'Usage'];
            if (composition) {
                sections.push('composition');
                headings.push('Composition');
            }
            sections.push('examples');
            headings.push('Examples');

            expect(page.sections).toEqual(sections);
            expect(page.headings).toEqual(headings);
        });

        it('leaves anatomy and the API reference to the shared layout', () => {
            expect(page.components).not.toContain('Anatomy');
            expect(page.components).not.toContain('APIReference');
        });

        it('keeps its hero in examples/hero.svelte', () => {
            expect(existsSync(resolve(routesDir, slug, 'examples/hero.svelte'))).toBe(true);
            expect(source).toContain("from './examples/hero.svelte'");
        });

        it('imports every example file it ships', () => {
            const siblings = exampleNames(slug).map((name) =>
                readFileSync(resolve(routesDir, slug, 'examples', `${name}.svelte`), 'utf8')
            );
            const referenced = (name: string) =>
                [source, ...siblings].some((file) => file.includes(`/${name}.svelte`));

            expect(exampleNames(slug).filter((name) => !referenced(name))).toEqual([]);
        });

        it('exports the same Usage snippets that the page shows', () => {
            const exported = usageSnippets(slug).map(({ code }) => code);

            expect(sectionSnippets('usage').length).toBeGreaterThan(0);
            expect(exported).toEqual(sectionSnippets('usage'));
        });

        it('ships copy-pasteable Usage and Composition snippets', () => {
            for (const code of [...sectionSnippets('usage'), ...sectionSnippets('composition')]) {
                const { script, markup } = splitSnippet(code);

                expect(code.startsWith('<script lang="ts">')).toBe(true);
                expect(() =>
                    compile(code, { runes: true, filename: `${slug}.svelte` })
                ).not.toThrow();
                expect(script).not.toMatch(/import\s+Shortcut\s+from/);
                expect(markup).not.toContain('$state(');
            }
        });

        it('guards escaped closing tags from biome --write', () => {
            const start = source.indexOf(`biome-ignore-start ${escapeRule}`);
            const end = source.indexOf(`biome-ignore-end ${escapeRule}`);
            let index = source.indexOf(escapedClose);
            if (index < 0) return;

            expect(start).toBeGreaterThanOrEqual(0);
            while (index >= 0) {
                expect(index).toBeGreaterThan(start);
                expect(index).toBeLessThan(end);
                index = source.indexOf(escapedClose, index + 1);
            }
        });

        it('exports clean markdown for LLMs', () => {
            const markdown = componentMarkdown(slug) ?? '';

            expect(markdown).toContain('\n## Usage\n');
            expect(markdown).toContain('\n## API\n');
            expect(markdown).not.toContain('$props(');
            expect(markdown).not.toContain('../playground/playground');
            expect(markdown).not.toContain(escapedClose);
        });
    });
});
