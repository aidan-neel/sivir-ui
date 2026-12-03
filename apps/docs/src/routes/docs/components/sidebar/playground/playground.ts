export type SidebarVariant = 'sidebar' | 'inset';

export type SidebarCollapsible = 'offcanvas' | 'icon' | 'none';

export type SidebarSide = 'left' | 'right';

export type SidebarSettings = {
    variant: SidebarVariant;
    collapsible: SidebarCollapsible;
    side: SidebarSide;
};

export const sidebarDefaults: SidebarSettings = {
    variant: 'inset',
    collapsible: 'icon',
    side: 'left'
};

const componentDefaults: SidebarSettings = {
    variant: 'sidebar',
    collapsible: 'offcanvas',
    side: 'left'
};

const hints: Record<SidebarCollapsible, string> = {
    offcanvas: 'Slide the panel out of view with the button in this header.',
    icon: 'Collapse the panel to an icon rail with the button in this header.',
    none: 'The panel stays expanded on desktop and opens as a sheet on mobile.'
};

const HERO_PLAYGROUND_IMPORT = `
    import {
        type SidebarCollapsible,
        type SidebarSide,
        type SidebarVariant,
        sidebarHint
    } from '../playground/playground';`;
const HERO_PROPS = `
    let {
        variant = 'inset',
        collapsible = 'icon',
        side = 'left'
    }: {
        variant?: SidebarVariant;
        collapsible?: SidebarCollapsible;
        side?: SidebarSide;
    } = $props();
`;
const HERO_HINT = `
    const hint = $derived(sidebarHint(collapsible));
`;
const HERO_ROOT_PROPS = `
    {collapsible}
    {variant}`;
const HERO_PANEL = '<Sidebar.Panel {side} ';
const HERO_HINT_TEXT = '<p>{hint}</p>';

function replaceOnce(source: string, anchor: string, replacement: string) {
    const index = source.indexOf(anchor);

    if (index === -1 || source.includes(anchor, index + anchor.length)) {
        throw new Error(
            `sidebarCode expects exactly one "${anchor.trim().split('\n')[0]}" in sidebar/examples/hero.svelte. Update the anchor in sidebar/playground/playground.ts to match the hero.`
        );
    }
    return source.slice(0, index) + replacement + source.slice(index + anchor.length);
}

export function sidebarHint(collapsible: SidebarCollapsible) {
    return hints[collapsible];
}

function rootAttributes(settings: SidebarSettings) {
    const attributes: string[] = [];

    if (settings.collapsible !== componentDefaults.collapsible) {
        attributes.push(`collapsible="${settings.collapsible}"`);
    }
    if (settings.variant !== componentDefaults.variant) {
        attributes.push(`variant="${settings.variant}"`);
    }
    return attributes.map((attribute) => `\n    ${attribute}`).join('');
}

function panelTag(settings: SidebarSettings) {
    if (settings.side === componentDefaults.side) {
        return '<Sidebar.Panel ';
    }
    return `<Sidebar.Panel side="${settings.side}" `;
}

/** The hero source with its playground wiring removed and the settings written onto the markup. */
export function sidebarCode(source: string, settings: SidebarSettings) {
    const edits: [anchor: string, replacement: string][] = [
        [HERO_PLAYGROUND_IMPORT, ''],
        [HERO_PROPS, ''],
        [HERO_HINT, ''],
        [HERO_ROOT_PROPS, rootAttributes(settings)],
        [HERO_PANEL, panelTag(settings)],
        [HERO_HINT_TEXT, `<p>${sidebarHint(settings.collapsible)}</p>`]
    ];

    return edits.reduce((code, [anchor, replacement]) => {
        return replaceOnce(code, anchor, replacement);
    }, source);
}

export function changedSidebarProps(settings: SidebarSettings) {
    const keys = Object.keys(sidebarDefaults) as (keyof SidebarSettings)[];

    return keys.filter((key) => {
        return key !== 'variant' && settings[key] !== sidebarDefaults[key];
    }).length;
}
