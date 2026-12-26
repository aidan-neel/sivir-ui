import { blockFiles, blockManifest } from '#lib/block-sources.js';
import { blockUsage } from '#lib/block-usage.js';
import { blocks, findBlock } from '#lib/blocks.js';
import { changelogLlmVersions, changelogVersions } from '#lib/changelog.js';
import type { ComponentSlug } from '#lib/component-anatomy.js';
import {
    type ComponentApiSection,
    getComponentDocMeta,
    isComponentSlug
} from '#lib/component-docs.js';
import { playgroundHeroCode } from '#lib/component-hero-code.js';
import {
    pageExamples,
    type SourceSnippet,
    staticHeroSource,
    usageSnippets
} from '#lib/component-sources.js';
import { components, sanitizeComponent } from '#lib/components.js';
import { sivirGuideMarkdown } from '#lib/skill.js';

const removedComponents = [
    {
        name: 'Approval Request',
        guidance:
            'Compose `AlertDialog` directly: put the review details in `AlertDialog.Description` and the decision in `AlertDialog.Exit` and `AlertDialog.Confirm`.'
    },
    {
        name: 'Marquee',
        guidance:
            'No replacement. If continuous scrolling is essential, wrap the content in your own Tailwind animation.'
    },
    {
        name: 'Panel',
        guidance: 'Use `Card.Root variant="panel"` for the framed panel surface.'
    },
    {
        name: 'Toolbar',
        guidance:
            'Use a `<div role="toolbar">` with Tailwind flex utilities. `Composer.Toolbar` still exists for composer actions.'
    },
    {
        name: 'Separator',
        guidance:
            'Use a semantic `<hr>` or a Tailwind border utility. Part-level separators such as `Breadcrumb.Separator` and `DropdownMenu.Separator` still exist.'
    }
] as const;

const indexes = import.meta.glob<string>('../../../../packages/sivir/src/components/*/index.ts', {
    eager: true,
    query: '?raw',
    import: 'default'
});

function indexSource(slug: ComponentSlug): string {
    const source = indexes[`../../../../packages/sivir/src/components/${slug}/index.ts`];
    if (source === undefined)
        throw new Error(`Missing packages/sivir/src/components/${slug}/index.ts`);
    return source;
}

function fence(language: string, content: string): string {
    return `~~~~${language}\n${content.trim()}\n~~~~`;
}

function tableCell(text: string): string {
    return text.replace(/\|/g, '\\|').replace(/\s+/g, ' ');
}

function apiMarkdown(part: ComponentApiSection): string[] {
    const lines = [`### ${part.name}`, ''];
    if (part.summary) lines.push(part.summary, '');
    if (part.aliases.length) {
        lines.push(
            `Also exported as ${part.aliases.map((alias) => `\`${alias}\``).join(', ')}.`,
            ''
        );
    }
    const props = [...part.props, ...part.commonProps];
    if (props.length) {
        lines.push('| Prop | Type | Default | Description |', '| --- | --- | --- | --- |');
        for (const prop of props) {
            const flags = [prop.required && 'required', prop.bindable && 'bindable'].filter(
                Boolean
            );
            const name = `\`${prop.name}\`${flags.length ? ` (${flags.join(', ')})` : ''}`;
            const fallback = prop.default === undefined ? '-' : `\`${tableCell(prop.default)}\``;
            lines.push(
                `| ${name} | \`${tableCell(prop.type)}\` | ${fallback} | ${tableCell(prop.description ?? '')} |`
            );
        }
        lines.push('');
    } else if (!part.accepts.length) {
        lines.push('Takes no props.', '');
    }
    if (part.accepts.length) {
        const accepted = part.accepts.map((name) => `\`${name}\``).join(', ');
        lines.push(`${props.length ? 'Also accepts' : 'Accepts'} ${accepted}.`, '');
    }
    return lines;
}

function heroCode(slug: ComponentSlug): string | undefined {
    return playgroundHeroCode[slug]?.() ?? staticHeroSource(slug);
}

function snippetsMarkdown(snippets: SourceSnippet[]): string[] {
    return snippets.flatMap(({ title, lang, code }) => ['', `### ${title}`, '', fence(lang, code)]);
}

export function componentMarkdown(component: string): string | undefined {
    if (!isComponentSlug(component)) return undefined;

    const meta = getComponentDocMeta(component);
    const dependencies = meta.dependencies.length ? meta.dependencies.join(', ') : 'None';
    const shared = meta.shared.length ? meta.shared.join(', ') : 'None';
    const install =
        meta.visibility === 'public'
            ? [
                  '### CLI',
                  '',
                  fence('sh', meta.install.cli),
                  '',
                  `Copies the source into \`${meta.install.cliImport}\`. Run \`bunx @sivir-ui/svelte init\` once per project first.`,
                  '',
                  '### Package',
                  '',
                  fence('sh', meta.install.package),
                  '',
                  `Import from \`${meta.install.packageImport}\`, and import \`@sivir-ui/svelte/ui.css\` once in your root stylesheet.`
              ]
            : [
                  'This component is available from the package API but is not a standalone CLI registry target. The CLI copies it only as a dependency of other components.',
                  '',
                  fence('sh', meta.install.package)
              ];
    const usage = usageSnippets(component);
    const hero = heroCode(component);
    const examples = pageExamples(component);

    return [
        `# ${meta.title}`,
        '',
        meta.description,
        '',
        `- Package: \`@sivir-ui/svelte\``,
        `- Component version: \`${meta.version}\``,
        `- Depends on Sivir components: ${dependencies}`,
        `- Shared utilities: ${shared}`,
        '',
        '## Install',
        '',
        ...install,
        ...(usage.length
            ? ['', '## Usage', ...usage.flatMap(({ lang, code }) => ['', fence(lang, code)])]
            : []),
        ...(hero ? ['', '## Example', '', fence('svelte', hero)] : []),
        '',
        '## API',
        '',
        "Generated at build time from the component source: prop tables from each part's typed props, then the public `index.ts`. Changes to those source files are reflected here. Parts that accept HTML attributes forward them to the rendered element.",
        '',
        ...meta.api.flatMap(apiMarkdown),
        '### Types',
        '',
        fence('ts', indexSource(component)),
        ...(examples.length ? ['', '## Examples', ...snippetsMarkdown(examples)] : []),
        '',
        `For the rendered reference, visit [/docs/components/${component}](/docs/components/${component}).`,
        ''
    ].join('\n');
}

export function brandMarkMarkdown(): string {
    return [
        '# Brand Mark',
        '',
        'The Sivir logo as a Svelte component. It ships only in the package, from the root and from `@sivir-ui/svelte/brand-mark`; the CLI cannot install it.',
        '',
        '## Install',
        '',
        fence('sh', 'bun add @sivir-ui/svelte'),
        '',
        '## API',
        '',
        '- `size?: number` sets both dimensions in pixels and defaults to `30`.',
        '- `class?: string` adds utility classes to the outer `span`.',
        '- `label?: string` gives the mark an accessible image name. Without a label, the mark is decorative and hidden from assistive technology.',
        '',
        '## Example',
        '',
        fence(
            'svelte',
            `<script>\n    import { BrandMark } from '@sivir-ui/svelte';\n</script>\n\n<BrandMark size={36} label="Sivir" />`
        ),
        '',
        "For a narrower import, use the default export: `import BrandMark from '@sivir-ui/svelte/brand-mark';`",
        ''
    ].join('\n');
}

const coreDocs = {
    introduction: `# Introduction

Sivir UI is a Svelte 5 and Tailwind CSS v4 component library. Install it as a package, or use the \`sivir\` CLI to copy component source into your project.

## Requirements

- Svelte 5 (the CLI defaults assume SvelteKit)
- Tailwind CSS v4

## Quick start

~~~~sh
bun add @sivir-ui/svelte
# then in your CSS:
# @import '@sivir-ui/svelte/ui.css';
~~~~

~~~~sh
bunx @sivir-ui/svelte init -y
bunx @sivir-ui/svelte add button
~~~~
`,
    installation: `# Installation

Install Sivir as a package to get components as a dependency, or use the CLI to copy their source into your project.

## Package

~~~~sh
bun add @sivir-ui/svelte
~~~~

Import the token sheet once in your root stylesheet. It includes Tailwind, so do not also import \`tailwindcss\`:

~~~~css
@import '@sivir-ui/svelte/ui.css';
~~~~

## CLI

~~~~sh
bunx @sivir-ui/svelte init -y
bunx @sivir-ui/svelte add button
~~~~

\`init\` writes \`sivir.json\`, copies \`ui.css\` and shared utilities into \`src/lib/sivir\`, installs the shared dependencies, and replaces \`@import 'tailwindcss';\` in the root stylesheet \`sv add tailwindcss\` creates (\`src/routes/layout.css\` or \`src/app.css\`) with an import of \`src/lib/sivir/ui.css\`, which includes Tailwind. For any other stylesheet, make that replacement yourself. Without \`-y\`, \`init\` asks for the directory and import alias (default \`$lib/sivir\`) and confirms the dependency install and stylesheet edit.

\`add\` copies each component and the Sivir components it depends on. Quote \`'*'\` to add every component. Blocks such as \`login\` are added by name and go into \`src/lib/sivir/blocks\`. \`sivir list\` prints component, block, and built-in theme slugs.
`,
    theming: `# Theming

Sivir components read CSS custom properties from \`ui.css\` (\`@sivir-ui/svelte/ui.css\`, or \`src/lib/sivir/ui.css\` after \`sivir init\`). Override them in your own CSS after that import: light values in \`@theme\`, dark values under \`.dark\`.

~~~~css
@theme {
  --color-primary: #155eef;
  --radius-lg: 0.55rem;
  --font-sans: 'DM Sans', sans-serif;
}

.dark {
  --color-primary: #7aa2ff;
}
~~~~

Dark mode applies when \`<html>\` has the \`.dark\` class; some components also read the class there. Sivir does not toggle it.

Built-in presets: \`sivir\`, \`legacy\`, \`magic\`, \`profitable\`, \`raven\`, \`clawd\`, \`inspiration\`, and \`government\`. In a CLI project, \`sivir add theme <slug>\` writes \`theme.css\` next to \`ui.css\`; import it after \`ui.css\`.

See the rendered guide at [/docs/theming](/docs/theming) for the token list and theme JSON.
`
} as const;

export function coreMarkdown(page: keyof typeof coreDocs): string {
    return coreDocs[page];
}

export function llmsTxt(origin: string): string {
    const links = [
        ['Introduction', '/docs/introduction.md'],
        ['Installation', '/docs/installation.md'],
        ['Theming', '/docs/theming.md'],
        ['Changelog', '/docs/changelog.md'],
        ['Blocks index', '/docs/blocks.md'],
        ['Components index', '/docs/components.md'],
        ['Brand Mark', '/docs/brand-mark.md'],
        ['Sivir skill', '/docs/skill.md'],
        ['Component selection', '/docs/component-selection.md'],
        ['Design language', '/docs/design-language.md'],
        ['XML sitemap', '/sitemap.xml'],
        ...changelogVersions.map((version) => [`Changelog ${version}`, `/changelog/${version}.md`]),
        ...changelogLlmVersions.map((version) => [
            `Changelog ${version} LLM context`,
            `/changelog/${version}/llm.md`
        ]),
        ...blocks.map((block) => [`${block.title} block`, `/docs/blocks/${block.slug}.md`]),
        ...components.map((component) => [
            sanitizeComponent(component),
            `/docs/components/${component}.md`
        ])
    ];

    return [
        '# Sivir UI',
        '',
        "Svelte 5 and Tailwind CSS v4 component library. The Markdown pages below hold each component's public API, runnable examples, and per-version upgrade notes.",
        '',
        `The current catalog contains ${components.length} components. Brand Mark is package-only. Approval Request, Marquee, Panel, Separator, and Toolbar were removed as standalone components; the components index lists their replacements.`,
        '',
        `Blocks are screens and sections built from those components: ${blocks.map((block) => block.title).join(', ')}. They install through the CLI only and have no package export.`,
        '',
        '## Agent skill',
        '',
        'Install the Sivir skill so coding agents that support skills load this index, the component selection guide, and the design language:',
        '',
        fence('sh', 'npx skills add aidan-neel/sivir-ui --skill sivir'),
        '',
        `The skill fetches ${origin}/llms.txt as the live catalog. If you are reading this file directly, follow the usage guide below, then load only the Markdown pages you need.`,
        '',
        '## How to use Sivir',
        '',
        sivirGuideMarkdown(origin),
        '',
        '## Documentation',
        '',
        ...links.map(([title, path]) => `- [${title}](${new URL(path, origin).href})`),
        ''
    ].join('\n');
}

export function blocksMarkdown(): string {
    return [
        '# Sivir UI blocks',
        '',
        'Screens and sections built from Sivir components. `sivir add <block>` copies the source and the components it needs into your project. Blocks have no package export.',
        '',
        ...blocks.map((block) => {
            return `- [${block.title}](/docs/blocks/${block.slug}.md) - ${block.description}`;
        }),
        ''
    ].join('\n');
}

export function blockMarkdown(slug: string): string | undefined {
    const block = findBlock(slug);

    if (!block) {
        return undefined;
    }

    const manifest = blockManifest(slug);

    return [
        `# ${block.title} block`,
        '',
        block.description,
        '',
        `- Block version: \`${manifest.version}\``,
        `- Depends on Sivir components: ${manifest.components.join(', ')}`,
        '',
        '## Install',
        '',
        fence('sh', `bunx @sivir-ui/svelte add ${slug}`),
        '',
        `Copies the source into \`$lib/sivir/blocks/${slug}\`, along with the components it needs. Run \`bunx @sivir-ui/svelte init\` once per project first. Blocks are not exported from the package.`,
        '',
        '## Usage',
        '',
        fence('svelte', blockUsage[slug]),
        '',
        '## Source',
        ...blockFiles(slug)
            .filter((file) => {
                return !file.name.endsWith('-logo.svelte');
            })
            .flatMap((file) => {
                return ['', `### ${file.name}`, '', fence(file.lang, file.code)];
            }),
        '',
        `For the live preview, visit [/docs/blocks/${slug}](/docs/blocks/${slug}).`,
        ''
    ].join('\n');
}

export function componentsMarkdown(): string {
    return [
        '# Sivir UI components',
        '',
        'Each component reference is generated at build time from its package manifest, public `index.ts`, and documentation examples.',
        '',
        ...components.map(
            (component) => `- [${sanitizeComponent(component)}](/docs/components/${component}.md)`
        ),
        '',
        '## Package assets',
        '',
        '- [Brand Mark](/docs/brand-mark.md) - package-only logo component; not available through `sivir add`.',
        '',
        '## Removed components',
        '',
        'These names are no longer standalone package exports or CLI installation targets.',
        '',
        ...removedComponents.map(({ name, guidance }) => `- **${name}:** ${guidance}`),
        ''
    ].join('\n');
}
