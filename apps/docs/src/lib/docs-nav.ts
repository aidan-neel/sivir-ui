import { blocks } from './blocks';
import type { ComponentSlug } from './component-anatomy';
import { sanitizeComponent } from './components';

export type DocsLink = {
    href: string;
    label: string;
};

export type DocsLinkGroup = {
    id: string;
    heading: string;
    /** The overview page or section the breadcrumb points to. */
    href: string;
    links: DocsLink[];
};

export type ComponentGroup = {
    id: string;
    heading: string;
    items: ComponentSlug[];
};

export const componentGroups: ComponentGroup[] = [
    {
        id: 'ai',
        heading: 'AI',
        items: [
            'conversation',
            'message',
            'composer',
            'model-selector',
            'attachment',
            'question',
            'reasoning',
            'tool',
            'response-stream',
            'source'
        ]
    },
    {
        id: 'inputs',
        heading: 'Inputs',
        items: [
            'button',
            'checkbox',
            'color-picker',
            'combobox',
            'input',
            'label',
            'radio-group',
            'select',
            'slider',
            'switch',
            'tag-input',
            'textarea',
            'toggle',
            'toggle-group'
        ]
    },
    {
        id: 'overlays',
        heading: 'Overlays',
        items: [
            'alert-dialog',
            'command',
            'context-menu',
            'dropdown-menu',
            'hover-card',
            'modal',
            'popover',
            'sheet',
            'tooltip'
        ]
    },
    {
        id: 'feedback',
        heading: 'Feedback',
        items: ['alert', 'badge', 'gauge', 'progress', 'skeleton', 'spinner', 'task-steps', 'toast']
    },
    {
        id: 'navigation',
        heading: 'Navigation',
        items: ['breadcrumb', 'fullscreen-nav', 'navigation-menu', 'pagination', 'sidebar', 'tabs']
    },
    {
        id: 'layout',
        heading: 'Layout',
        items: [
            'accordion',
            'avatar',
            'card',
            'collapsible',
            'reorder-list',
            'scroll-area',
            'show-more'
        ]
    },
    {
        id: 'content',
        heading: 'Content',
        items: [
            'chart',
            'code-block',
            'copy-button',
            'file-diff',
            'markdown',
            'shortcut',
            'typography'
        ]
    }
];

export const guideLinks: DocsLink[] = [
    { href: '/docs/introduction', label: 'Introduction' },
    { href: '/docs/installation', label: 'Installation' },
    { href: '/docs/theming', label: 'Theming' },
    { href: '/docs/skill', label: 'Skill' },
    { href: '/docs/components', label: 'Components' }
];

export const studioLink: DocsLink = { href: '/studio', label: 'Studio' };

export const changelogLink: DocsLink = { href: '/docs/changelog', label: 'Changelog' };

/** The rows above the component groups in the sidebar. */
export const mainLinks: DocsLink[] = [...guideLinks, studioLink, changelogLink];

export const componentLinkGroups: DocsLinkGroup[] = componentGroups.map((group) => {
    return {
        id: group.id,
        heading: group.heading,
        href: `/docs/components#group-${group.id}`,
        links: group.items.map((slug) => {
            return {
                href: `/docs/components/${slug}`,
                label: sanitizeComponent(slug)
            };
        })
    };
});

export const blockLinkGroup: DocsLinkGroup = {
    id: 'blocks',
    heading: 'Blocks',
    href: '/docs/blocks',
    links: [
        { href: '/docs/blocks', label: 'All blocks' },
        ...blocks.map((block) => {
            return {
                href: `/docs/blocks/${block.slug}`,
                label: block.title
            };
        })
    ]
};

const standaloneLinks = [...guideLinks, changelogLink];

/** The groups in the sidebar and search, below the main links. */
export const linkGroups: DocsLinkGroup[] = [blockLinkGroup, ...componentLinkGroups];

/** Reading order for previous and next: guides, components, blocks, then the changelog. */
export const docsSequence: DocsLink[] = [
    ...guideLinks,
    ...componentLinkGroups.flatMap((group) => group.links),
    ...blockLinkGroup.links,
    changelogLink
];

export function findLinkGroup(pathname: string): DocsLinkGroup | undefined {
    return linkGroups.find((group) => group.links.some((link) => link.href === pathname));
}

export function docsBreadcrumb(pathname: string): DocsLink[] {
    if (pathname === blockLinkGroup.href) {
        return [{ href: blockLinkGroup.href, label: blockLinkGroup.heading }];
    }

    const group = findLinkGroup(pathname);
    const links = group?.links ?? standaloneLinks;
    const current = links.find((link) => link.href === pathname);

    if (!current) {
        return [];
    }

    return group ? [{ href: group.href, label: group.heading }, current] : [current];
}

/** Every page in the docs sequence has a Markdown twin. */
export function docsMarkdownHref(pathname: string): string | undefined {
    const published = docsSequence.some((link) => link.href === pathname);
    return published ? `${pathname}.md` : undefined;
}
