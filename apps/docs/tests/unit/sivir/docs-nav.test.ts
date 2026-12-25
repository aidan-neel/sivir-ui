import { describe, expect, it } from 'vitest';
import { blocks } from '#lib/blocks.js';
import { components } from '#lib/components.js';
import {
    componentGroups,
    docsBreadcrumb,
    docsMarkdownHref,
    docsSequence,
    findLinkGroup,
    linkGroups,
    mainLinks
} from '#lib/docs-nav.js';

describe('docs navigation', () => {
    it('lists every component in exactly one sidebar group', () => {
        const grouped = componentGroups.flatMap((group) => group.items);

        expect([...grouped].sort()).toEqual([...components].sort());
    });

    it('reads in sidebar order without repeating a page', () => {
        const hrefs = docsSequence.map((link) => link.href);

        expect(hrefs[0]).toBe('/docs/introduction');
        expect(hrefs.at(-1)).toBe('/docs/changelog');
        expect(new Set(hrefs).size).toBe(hrefs.length);
    });

    it('keeps Studio and Changelog with the guides', () => {
        expect(mainLinks.map((link) => link.label)).toEqual([
            'Introduction',
            'Installation',
            'Theming',
            'Skill',
            'Components',
            'Studio',
            'Changelog'
        ]);
    });

    it('shows the group before a component and only the page elsewhere', () => {
        expect(docsBreadcrumb('/docs/components/tabs')).toEqual([
            { href: '/docs/components#group-navigation', label: 'Navigation' },
            { href: '/docs/components/tabs', label: 'Tabs' }
        ]);
        expect(docsBreadcrumb('/docs/theming').map((link) => link.label)).toEqual(['Theming']);
        expect(docsBreadcrumb('/docs/nope')).toEqual([]);
        expect(findLinkGroup('/docs/theming')).toBeUndefined();
    });

    it('lists Blocks in the sidebar and leads back to the overview', () => {
        expect(linkGroups[0].links.map((link) => link.href)).toEqual([
            '/docs/blocks',
            ...blocks.map((block) => `/docs/blocks/${block.slug}`)
        ]);
        expect(docsBreadcrumb('/docs/blocks')).toEqual([{ href: '/docs/blocks', label: 'Blocks' }]);
        expect(docsBreadcrumb('/docs/blocks/login')).toEqual([
            { href: '/docs/blocks', label: 'Blocks' },
            { href: '/docs/blocks/login', label: 'Login' }
        ]);
    });

    it('offers Markdown only for published pages', () => {
        expect(docsMarkdownHref('/docs/components/tabs')).toBe('/docs/components/tabs.md');
        expect(docsMarkdownHref('/docs/blocks/login')).toBe('/docs/blocks/login.md');
        expect(docsMarkdownHref('/docs/blocks/thread')).toBeUndefined();
    });
});
