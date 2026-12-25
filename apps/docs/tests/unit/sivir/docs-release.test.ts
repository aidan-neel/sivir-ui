import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { blocks, draftBlocks } from '#lib/blocks.js';
import {
    changelogDocsMarkdown,
    changelogLlmMarkdown,
    changelogLlmVersions,
    changelogMarkdown,
    changelogVersions
} from '#lib/changelog.js';
import { components } from '#lib/components.js';
import {
    blockMarkdown,
    blocksMarkdown,
    brandMarkMarkdown,
    componentMarkdown,
    componentsMarkdown
} from '#lib/llms.js';
import { knownReleases } from '#lib/server/published-releases.js';
import { sivirGuideMarkdown, skillMarkdown } from '#lib/skill.js';
import { GET as getChangelog } from '../../../src/routes/changelog/[version].md/+server';
import { GET as getLlms } from '../../../src/routes/llms.txt/+server';
import { GET as getRobots } from '../../../src/routes/robots.txt/+server';
import { GET as getSitemap } from '../../../src/routes/sitemap.xml/+server';

const root = resolve(process.cwd(), '../..');
const removedComponents = ['approval-request', 'marquee', 'panel', 'separator', 'toolbar'];

function directoryNames(path: string): string[] {
    return readdirSync(path, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
        .map((entry) => entry.name)
        .sort((left, right) => left.localeCompare(right));
}

describe('docs release contracts', () => {
    it('keeps package components, explicit routes, and navigation in sync', () => {
        const packageComponents = directoryNames(resolve(root, 'packages/sivir/src/components'));
        const routeComponents = directoryNames(
            resolve(root, 'apps/docs/src/routes/docs/components')
        ).filter((name) => !name.startsWith('['));

        expect(components).toEqual(packageComponents);
        expect(routeComponents).toEqual(packageComponents);
    });

    it('keeps published blocks, package blocks, and docs routes in sync', () => {
        const slugs = blocks
            .map((block) => block.slug)
            .sort((left, right) => left.localeCompare(right));
        const routes = directoryNames(resolve(root, 'apps/docs/src/routes/docs/blocks')).filter(
            (name) => !/^[[(]/.test(name)
        );

        expect(slugs).toEqual(directoryNames(resolve(root, 'packages/sivir/src/blocks')));
        expect(slugs).toEqual(routes);
    });

    it('documents published blocks for agents and leaves drafts out', async () => {
        const url = new URL('https://preview.example/');
        const index = await (
            (await getLlms({ url } as Parameters<typeof getLlms>[0])) as Response
        ).text();
        const sitemap = await (
            (await getSitemap({ url } as Parameters<typeof getSitemap>[0])) as Response
        ).text();

        for (const { slug } of blocks) {
            const reference = blockMarkdown(slug);

            expect(reference).toContain(`bunx @sivir-ui/svelte add ${slug}`);
            expect(reference).toContain(`$lib/sivir/blocks/${slug}`);
            expect(reference).not.toContain("from '@sivir-ui/svelte");
            expect(blocksMarkdown()).toContain(`/docs/blocks/${slug}.md`);
            expect(index).toContain(`https://preview.example/docs/blocks/${slug}.md`);
            expect(sitemap).toContain(`<loc>https://preview.example/docs/blocks/${slug}</loc>`);
        }
        for (const { slug } of draftBlocks) {
            expect(blockMarkdown(slug)).toBeUndefined();
            expect(blocksMarkdown()).not.toContain(`/docs/blocks/${slug}`);
            expect(index).not.toContain(`/docs/blocks/${slug}`);
            expect(sitemap).not.toContain(`/docs/blocks/${slug}`);
        }
        expect(sitemap).not.toContain('<loc>https://preview.example/blocks/');
    });

    it('uses the live component count in homepage copy', () => {
        const homepage = readFileSync(resolve(root, 'apps/docs/src/routes/+page.svelte'), 'utf8');
        const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
        // biome-ignore lint/suspicious/noTemplateCurlyInString: matches the template literal in the homepage source
        expect(homepage).toContain('${components.length} Svelte components for apps');
        expect(homepage).not.toMatch(/\b\d+ (?:Svelte )?components\b/);
        expect(readme).toContain(`badge/Components-${components.length}-`);
    });

    it('serves an origin-aware robots file', async () => {
        const response = (await getRobots({
            url: new URL('https://preview.example/robots.txt')
        } as Parameters<typeof getRobots>[0])) as Response;

        expect(response.headers.get('content-type')).toContain('text/plain');
        expect(await response.text()).toContain('Sitemap: https://preview.example/sitemap.xml');
    });

    it('lists every public component in the origin-aware sitemap', async () => {
        const response = (await getSitemap({
            url: new URL('https://preview.example/sitemap.xml')
        } as Parameters<typeof getSitemap>[0])) as Response;
        const body = await response.text();

        expect(response.headers.get('content-type')).toContain('application/xml');
        for (const component of components) {
            expect(body).toContain(
                `<loc>https://preview.example/docs/components/${component}</loc>`
            );
        }
        expect(body).toContain('<loc>https://preview.example/docs/components</loc>');
        expect(body.match(/<url>/g)).toHaveLength(
            components.length * 2 +
                blocks.length * 2 +
                20 +
                changelogVersions.length +
                changelogLlmVersions.length
        );
        expect(body).toContain('<loc>https://preview.example/docs/changelog</loc>');
        expect(body).toContain('<loc>https://preview.example/docs/changelog.md</loc>');
        expect(body).toContain('<loc>https://preview.example/llms.txt</loc>');
        expect(body).toContain('<loc>https://preview.example/docs/skill.md</loc>');
        expect(body).toContain('<loc>https://preview.example/docs/skill</loc>');
        expect(body).toContain('<loc>https://preview.example/docs/component-selection.md</loc>');
        expect(body).toContain('<loc>https://preview.example/docs/design-language.md</loc>');
        expect(body).toContain('<loc>https://preview.example/studio</loc>');
        for (const version of changelogVersions) {
            expect(body).toContain(`<loc>https://preview.example/changelog/${version}.md</loc>`);
        }
        for (const version of changelogLlmVersions) {
            expect(body).toContain(
                `<loc>https://preview.example/changelog/${version}/llm.md</loc>`
            );
        }
        for (const component of components) {
            expect(body).toContain(
                `<loc>https://preview.example/docs/components/${component}.md</loc>`
            );
        }
        expect(body).not.toContain('<loc>https://preview.example/themes</loc>');
        expect(body).not.toContain('/themes/studio');
        expect(body).not.toContain('/docs/styling');
    });

    it('provides complete Markdown references for agents', async () => {
        const response = (await getLlms({
            url: new URL('https://preview.example/llms.txt')
        } as Parameters<typeof getLlms>[0])) as Response;
        const index = await response.text();

        expect(response.headers.get('content-type')).toContain('text/markdown');
        expect(index).toContain('https://preview.example/docs/introduction.md');
        expect(index).toContain('https://preview.example/docs/brand-mark.md');
        expect(index).toContain('https://preview.example/docs/changelog.md');
        expect(index).toContain('https://preview.example/docs/skill.md');
        expect(index).toContain('https://preview.example/sitemap.xml');
        expect(index).toContain('npx skills add aidan-neel/sivir-ui --skill sivir');
        expect(index).toContain('## How to use Sivir');
        expect(index).toContain('### Step 1: Establish the Project State');
        expect(index).toContain('This file is the live Sivir index.');
        expect(index).toContain(`The current catalog contains ${components.length} components`);
        expect(skillMarkdown('https://preview.example')).toContain(
            'Fetch `https://preview.example/llms.txt`'
        );
        expect(sivirGuideMarkdown('https://preview.example')).toContain(
            'https://preview.example/docs/component-selection.md'
        );
        for (const version of changelogVersions) {
            expect(index).toContain(`https://preview.example/changelog/${version}.md`);
        }
        for (const version of changelogLlmVersions) {
            expect(index).toContain(`https://preview.example/changelog/${version}/llm.md`);
        }
        for (const component of components) {
            expect(index).toContain(`https://preview.example/docs/components/${component}.md`);
            const reference = componentMarkdown(component);
            expect(reference).toMatch(/^# .+/);
            expect(reference).toContain('## API');
            expect(reference).toContain('## Install');
        }
        for (const removed of removedComponents) {
            expect(index).not.toContain(`/docs/components/${removed}.md`);
        }
    });

    it('documents package-only and removed component contracts accurately', () => {
        const brandMark = brandMarkMarkdown();
        const componentIndex = componentsMarkdown();

        expect(brandMark).toContain("import { BrandMark } from '@sivir-ui/svelte'");
        expect(brandMark).toContain('`label?: string`');
        expect(componentIndex).toContain('**Approval Request:**');
        expect(componentIndex).toContain('Compose `AlertDialog` directly');
        expect(componentIndex).toContain('Card.Root variant="panel"');
        expect(componentIndex).toContain('**Marquee:**');
        expect(componentIndex).toContain('**Separator:**');

        for (const removed of removedComponents) {
            expect(componentMarkdown(removed)).toBeUndefined();
            expect(componentIndex).not.toContain(`/docs/components/${removed}.md`);
        }
    });

    it('uses CLI installation only for registry-public components', () => {
        for (const component of components) {
            const reference = componentMarkdown(component);
            expect(reference).toContain(`bunx @sivir-ui/svelte add ${component}`);
        }
    });

    it('serves every release as compiled Markdown for integrations', async () => {
        expect(changelogVersions).toContain('0.2.1');
        expect(changelogVersions).toContain('0.2.6');
        expect(changelogMarkdown('missing')).toBeUndefined();

        const response = (await getChangelog({
            params: { version: '0.2.1' }
        } as Parameters<typeof getChangelog>[0])) as Response;

        expect(response.headers.get('content-type')).toContain('text/markdown');
        expect(await response.text()).toContain('# @sivir-ui/svelte 0.2.1 changelog');
        expect(changelogMarkdown('0.2.1')).toContain('## Feature');
        expect(changelogMarkdown('0.2.1')).toContain('versioned Markdown changelog');
        expect(changelogMarkdown('0.2.6')).toContain('inset frame');
        expect(changelogMarkdown('0.2.6')).toContain('/changelog/0.2.6/llm.md');
        expect(changelogMarkdown('0.2.6')).not.toContain('## Llm');
        expect(changelogDocsMarkdown(knownReleases)).toContain('Includes 0.2.5, 0.2.6, and 0.2.7.');
        expect(changelogDocsMarkdown(knownReleases)).not.toContain(
            'Do not rebuild these as a flat bordered card'
        );
        expect(changelogLlmVersions).toContain('0.2.6');
        expect(changelogLlmMarkdown('0.2.1')).toBeUndefined();
        expect(changelogLlmMarkdown('0.2.6')).toContain('sivir-inset-frame');
    });

    it('derives LLM references from current component manifests, APIs, and examples', () => {
        const buttonReference = componentMarkdown('button');
        const toolReference = componentMarkdown('tool');
        const reasoningReference = componentMarkdown('reasoning');

        expect(buttonReference).toContain('Quiet matches ghost text color without a hover fill.');
        expect(toolReference).toContain('Tool.Call');
        expect(toolReference).toContain('Tool.Trigger');
        expect(reasoningReference).toContain('Button quiet variant');
        expect(buttonReference).toContain('Changes to those source files are reflected here');
    });

    it('keeps getting-started docs free of the Studio and wrong CLI invocations', () => {
        const pages = [
            'apps/docs/src/routes/docs/introduction/+page.svelte',
            'apps/docs/src/routes/docs/installation/+page.svelte',
            'apps/docs/src/routes/docs/installation/samples.ts',
            'apps/docs/src/routes/docs/theming/+page.svelte'
        ];
        for (const page of pages) {
            const source = readFileSync(resolve(root, page), 'utf8');
            expect(source, page).not.toContain('--package @sivir-ui/svelte sivir');
            expect(source, page).not.toContain('/docs/styling');
        }
        // The theming guide documents the visual theme builder; the install
        // path pages stay free of it.
        for (const page of pages.slice(0, 3)) {
            const source = readFileSync(resolve(root, page), 'utf8');
            expect(source, page).not.toMatch(/\bStudio\b|\/studio\b/);
        }
        const install = pages
            .slice(1, 3)
            .map((page) => {
                return readFileSync(resolve(root, page), 'utf8');
            })
            .join('\n');
        expect(install).toContain('bunx @sivir-ui/svelte init');
        expect(install).toContain('bun add @sivir-ui/svelte');
        const stylingRedirect = readFileSync(
            resolve(root, 'apps/docs/src/routes/docs/styling/+page.ts'),
            'utf8'
        );
        expect(stylingRedirect).toContain("redirect(301, '/docs/theming')");
    });

    it('keeps Docker/docs deployment contracts intact (registry optional for v1)', () => {
        const compose = readFileSync(resolve(root, 'docker-compose.yml'), 'utf8');
        const dockerfile = readFileSync(resolve(root, 'apps/docs/Dockerfile'), 'utf8');
        const registryDockerfile = readFileSync(resolve(root, 'apps/registry/Dockerfile'), 'utf8');
        const viteConfig = readFileSync(resolve(root, 'apps/docs/vite.config.ts'), 'utf8');

        // Compose still wires registry for local full-stack dev; v1 public docs do not require it.
        expect(compose).toContain("THEME_REGISTRY_URL: 'http://registry:4100'");
        expect(dockerfile).toContain('FROM oven/bun:1.3.14');
        expect(dockerfile).toContain('ENV DOCS_ADAPTER=node');
        expect(dockerfile).toContain('ENV LEFTHOOK=0');
        expect(dockerfile).toContain('bun install --frozen-lockfile --ignore-scripts');
        expect(dockerfile).toContain('COPY apps/installer-lab/package.json');
        expect(dockerfile).not.toContain('/repo/node_modules ./node_modules');
        expect(viteConfig).toContain("process.env.DOCS_ADAPTER === 'node'");
        expect(viteConfig).toContain(
            "noExternal: ['@floating-ui/dom', 'clsx', 'tailwind-variants']"
        );
        expect(registryDockerfile).toContain('COPY packages/sivir ./packages/sivir');
        expect(registryDockerfile).toContain('FROM oven/bun:1.3.14');
        expect(registryDockerfile).toContain('ENV LEFTHOOK=0');
        expect(registryDockerfile).toContain('bun install --frozen-lockfile --ignore-scripts');
        expect(registryDockerfile).toContain("--filter='registry' --filter='@sivir-ui/svelte'");
        expect(registryDockerfile).toContain('COPY --from=build');
        expect(registryDockerfile).toContain('COPY apps/installer-lab/package.json');
    });
});
