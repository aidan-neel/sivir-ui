import { blocks } from '#lib/blocks.js';
import { changelogLlmVersions, changelogVersions } from '#lib/changelog.js';
import { components } from '#lib/components.js';

export const htmlDocPaths = [
    '/',
    '/docs/introduction',
    '/docs/installation',
    '/docs/theming',
    '/docs/skill',
    '/docs/changelog',
    '/docs/blocks',
    '/docs/components',
    '/studio',
    ...blocks.map((block) => `/docs/blocks/${block.slug}`),
    ...components.map((component) => `/docs/components/${component}`)
];

export const llmDocPaths = [
    '/llms.txt',
    '/docs/introduction.md',
    '/docs/installation.md',
    '/docs/theming.md',
    '/docs/changelog.md',
    '/docs/blocks.md',
    '/docs/components.md',
    '/docs/brand-mark.md',
    '/docs/skill.md',
    '/docs/component-selection.md',
    '/docs/design-language.md',
    ...changelogVersions.map((version) => `/changelog/${version}.md`),
    ...changelogLlmVersions.map((version) => `/changelog/${version}/llm.md`),
    ...blocks.map((block) => `/docs/blocks/${block.slug}.md`),
    ...components.map((component) => `/docs/components/${component}.md`)
];

export function sitemapPaths(): string[] {
    return [...htmlDocPaths, ...llmDocPaths];
}
