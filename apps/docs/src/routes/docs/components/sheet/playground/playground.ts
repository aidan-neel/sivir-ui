export type SheetSide = 'left' | 'right';

export type SheetSettings = {
    side: SheetSide;
    allowClickOutside: boolean;
};

export const sheetDefaults: SheetSettings = {
    side: 'right',
    allowClickOutside: true
};

const HERO_PROPS = `
    let {
        side = 'right',
        allowClickOutside = true
    }: {
        side?: 'left' | 'right';
        allowClickOutside?: boolean;
    } = $props();
`;
const HERO_CONTENT = '<Sheet.Content {side} {allowClickOutside}>';

function replaceOnce(source: string, anchor: string, replacement: string) {
    const index = source.indexOf(anchor);

    if (index === -1 || source.includes(anchor, index + anchor.length)) {
        throw new Error(
            `sheetCode expects exactly one "${anchor.trim().split('\n')[0]}" in sheet/examples/hero.svelte. Update the anchor in sheet/playground/playground.ts to match the hero.`
        );
    }
    return source.slice(0, index) + replacement + source.slice(index + anchor.length);
}

function contentProps(settings: SheetSettings) {
    const props: string[] = [];

    if (settings.side !== sheetDefaults.side) {
        props.push(`side="${settings.side}"`);
    }
    if (!settings.allowClickOutside) {
        props.push('allowClickOutside={false}');
    }
    return props.map((prop) => ` ${prop}`).join('');
}

/** The hero source with its playground props removed and the settings written onto `Sheet.Content`. */
export function sheetCode(source: string, settings: SheetSettings) {
    const withoutProps = replaceOnce(source, HERO_PROPS, '');

    return replaceOnce(withoutProps, HERO_CONTENT, `<Sheet.Content${contentProps(settings)}>`);
}

export function changedSheetProps(settings: SheetSettings) {
    const keys = Object.keys(sheetDefaults) as (keyof SheetSettings)[];

    return keys.filter((key) => {
        return settings[key] !== sheetDefaults[key];
    }).length;
}
