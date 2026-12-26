import { defaultTokenValues, themeStageCss } from '#lib/server/theme-stage.js';

export function load() {
    return {
        stageCss: themeStageCss(),
        tokenValues: defaultTokenValues()
    };
}
