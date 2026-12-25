import type { Theme } from '@sivir-ui/svelte/themes/theme';
import { fonts } from '#lib/fonts.svelte.js';

export type FontRole = 'body' | 'header' | 'mono';

export type FontOption = {
    label: string;
    value: string;
};

function fontsIn(category: (typeof fonts)[number]['category']): FontOption[] {
    return fonts
        .filter((font) => font.category === category)
        .map((font) => {
            return {
                label: font.name,
                value: font.family
            };
        });
}

const sansFonts = fontsIn('Sans serif').sort((left, right) => {
    return Number(right.label === 'Inter') - Number(left.label === 'Inter');
});
const serifFonts = fontsIn('Serif');
const monoFonts = fontsIn('Monospace');

export const fontRoles: Record<FontRole, { label: string; key: FontKey; options: FontOption[] }> = {
    body: {
        label: 'Body',
        key: 'fontSans',
        options: sansFonts
    },
    header: {
        label: 'Headings',
        key: 'fontHeader',
        options: [
            {
                label: 'Same as body',
                value: 'var(--font-sans)'
            },
            ...serifFonts,
            ...sansFonts
        ]
    },
    mono: {
        label: 'Code',
        key: 'fontMono',
        options: [...monoFonts, ...sansFonts, ...serifFonts]
    }
};

type FontKey = keyof Pick<Theme, 'fontSans' | 'fontHeader' | 'fontMono'>;
