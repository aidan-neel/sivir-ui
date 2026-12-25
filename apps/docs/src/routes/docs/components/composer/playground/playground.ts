import type { ComposerContextVariant, ComposerStatus } from '@sivir-ui/svelte/components/composer';
import heroSource from '../examples/hero.svelte?raw';

export type ComposerSettings = {
    status: ComposerStatus;
    generating: boolean;
    disabled: boolean;
    allowEmpty: boolean;
    submitOnEnter: boolean;
    contextVariant: ComposerContextVariant;
};

export const composerDefaults: ComposerSettings = {
    status: 'idle',
    generating: false,
    disabled: false,
    allowEmpty: false,
    submitOnEnter: true,
    contextVariant: 'ring'
};

const SETTINGS_PROPS = /let \{[^=]*generating = \$bindable[\s\S]*?\} = \$props\(\);/;
const ROOT_SETTINGS = / {8}\{status\}\n {8}\{disabled\}\n {8}\{allowEmpty\}\n/;
const CONTEXT_SETTING = / {20}variant=\{contextVariant\}\n/;
const INPUT_SETTING = / {16}\{submitOnEnter\}\n/;

function attributeLines(attributes: (string | undefined)[], indent: string) {
    return attributes
        .filter((attribute) => {
            return attribute !== undefined;
        })
        .map((attribute) => {
            return `${indent}${attribute}\n`;
        })
        .join('');
}

/** The hero's copyable source for the given settings. */
export function composerCode(settings: ComposerSettings) {
    const rootAttributes = [
        settings.status === composerDefaults.status ? undefined : `status="${settings.status}"`,
        settings.disabled ? 'disabled' : undefined,
        settings.allowEmpty ? 'allowEmpty' : undefined
    ];
    const inputAttributes = [settings.submitOnEnter ? undefined : 'submitOnEnter={false}'];

    const contextAttributes = [
        settings.contextVariant === composerDefaults.contextVariant
            ? undefined
            : `variant="${settings.contextVariant}"`
    ];

    return heroSource
        .replace(
            "{ demoModels as models } from '#lib/demo-models.js'",
            "{ models } from './models'"
        )
        .replace(/ {8}ComposerContextVariant,\n/, '')
        .replace(/ {8}ComposerStatus,\n/, '')
        .replace(SETTINGS_PROPS, () => {
            return `let generating = $state(${settings.generating});`;
        })
        .replace(ROOT_SETTINGS, attributeLines(rootAttributes, ' '.repeat(8)))
        .replace(INPUT_SETTING, attributeLines(inputAttributes, ' '.repeat(16)))
        .replace(CONTEXT_SETTING, attributeLines(contextAttributes, ' '.repeat(20)));
}

export function changedComposerProps(settings: ComposerSettings) {
    const keys = Object.keys(composerDefaults) as (keyof ComposerSettings)[];

    return keys.filter((key) => {
        return settings[key] !== composerDefaults[key];
    }).length;
}
