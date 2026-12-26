import type { ButtonVariant } from '@sivir-ui/svelte/components/button';
import heroSource from '../examples/hero.svelte?raw';

export type ModelSelectorVariant = Extract<ButtonVariant, 'outline' | 'secondary' | 'ghost'>;

export type ModelSelectorSettings = {
    variant: ModelSelectorVariant;
};

export const modelSelectorDefaults: ModelSelectorSettings = {
    variant: 'outline'
};

const PLAYGROUND_IMPORT = / {4}import type \{ ModelSelectorVariant \}[^\n]*\n/;
const SETTINGS_PROPS = / {4}let \{\n {8}variant = [\s\S]*?\} = \$props\(\);\n\n/;

/** The hero's copyable source for the given settings. */
export function modelSelectorCode(settings: ModelSelectorSettings) {
    const variant =
        settings.variant === modelSelectorDefaults.variant ? '' : ` variant="${settings.variant}"`;

    return heroSource
        .replace('#lib/logos/index.js', './logos')
        .replace(PLAYGROUND_IMPORT, '')
        .replace(SETTINGS_PROPS, '')
        .replace(' {variant}', variant);
}
