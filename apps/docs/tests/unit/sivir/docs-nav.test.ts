import { describe, expect, it } from 'vitest';
import { components } from '#lib/components.js';
import {
    componentGroups,
    docsBreadcrumb,
    docsMarkdownHref,
    docsSequence,
    findLinkGroup,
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

    it('offers Markdown only for published pages', () => {
        expect(docsMarkdownHref('/docs/components/tabs')).toBe('/docs/components/tabs.md');
        expect(docsMarkdownHref('/docs/blocks/thread')).toBeUndefined();
    });
});
