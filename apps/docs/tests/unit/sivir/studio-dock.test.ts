import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';
import { themeToCss } from '@sivir-ui/svelte/themes/theme';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ditherImage } from '#lib/studio/dither.js';
import { scopeCss, scopeSelector } from '#lib/studio/scoped-theme.js';
import { studioShortcut } from '#lib/studio/shortcuts.js';
import { readStoredStudio, saveStudio } from '#lib/studio/stored-studio.js';
import { cssChanges } from '#lib/studio/studio-chrome.js';
import { StudioState } from '#lib/studio/studio-state.svelte.js';

describe('Scoped themes', () => {
    it('keeps the root specificity of each selector', () => {
        expect(scopeSelector(':root, :host', 'scope')).toBe('.scope');
        expect(scopeSelector('.dark', 'scope')).toBe(':where(.dark) .scope');
        expect(scopeSelector(':root:not(.dark)', 'scope')).toBe(
            ':where(:root:not(.dark)) .scope.scope'
        );
    });

    it('leaves no root selector behind for any preset', () => {
        for (const preset of builtInThemePresets) {
            const selectors = scopeCss(themeToCss(preset), 'scope').match(/[^{}]+(?=\{)/g) ?? [];

            expect(selectors.length).toBeGreaterThan(0);

            for (const selector of selectors) {
                expect(selector, preset.slug).toContain('.scope');
            }
        }
    });
});

describe('Studio shortcuts', () => {
    afterEach(() => {
        document.body.replaceChildren();
    });

    function press(target: Element, init: KeyboardEventInit) {
        let shortcut: ReturnType<typeof studioShortcut> = null;

        document.body.append(target);
        target.addEventListener('keydown', (event) => {
            shortcut = studioShortcut(event as KeyboardEvent);
        });
        target.dispatchEvent(
            new KeyboardEvent('keydown', {
                bubbles: true,
                ...init
            })
        );

        return shortcut;
    }

    it('reads undo, redo, search and escape', () => {
        const button = document.createElement('button');

        expect(press(button, { key: 'z', metaKey: true })).toBe('undo');
        expect(press(button, { key: 'Z', ctrlKey: true, shiftKey: true })).toBe('redo');
        expect(press(button, { key: 'y', ctrlKey: true })).toBe('redo');
        expect(press(button, { key: 'K', metaKey: true, shiftKey: true })).toBe('search');
        expect(press(button, { key: 'Escape' })).toBe('escape');
        expect(press(button, { key: 'z' })).toBeNull();
    });

    it('leaves undo to text fields but not to sliders', () => {
        const text = document.createElement('input');
        const slider = document.createElement('input');

        slider.type = 'range';

        expect(press(text, { key: 'z', metaKey: true })).toBeNull();
        expect(press(slider, { key: 'z', metaKey: true })).toBe('undo');
    });

    it('leaves Escape to an open dialog', () => {
        const dialog = document.createElement('div');

        dialog.setAttribute('role', 'dialog');

        expect(press(dialog, { key: 'Escape' })).toBeNull();
    });
});

describe('Studio state', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('switches presets without asking and brings the edits back on undo', () => {
        const studio = new StudioState();

        studio.selectPreset('legacy');
        studio.setBrand('#ABCDEF');

        const edited = studio.draft;

        expect(studio.dirty).toBe(true);

        studio.selectPreset('magic');

        expect(studio.base.slug).toBe('magic');
        expect(studio.dirty).toBe(false);

        studio.undo();

        expect(studio.base.slug).toBe('legacy');
        expect(studio.draft).toBe(edited);

        studio.redo();

        expect(studio.base.slug).toBe('magic');
        studio.destroy();
    });

    it('resets to the preset it started from', () => {
        const studio = new StudioState();

        studio.selectPreset('magic');
        studio.setHeaderSize(24);
        studio.reset();

        expect(studio.base.slug).toBe('magic');
        expect(studio.dirty).toBe(false);
        expect(studio.canUndo).toBe(true);
        studio.destroy();
    });

    it('restores the saved draft with the preset it started from', () => {
        const studio = new StudioState();

        studio.selectPreset('raven');
        studio.setBrand('#123456');
        saveStudio(studio.theme, studio.base.slug);

        const stored = readStoredStudio();

        expect(stored?.base.slug).toBe('raven');
        expect(stored?.draft.brandColors).toEqual(studio.draft.brandColors);
        studio.destroy();
    });
});

describe('Exported changes', () => {
    it('lists only the properties that differ, under their selector', () => {
        const base = ':root {\n    --a: 1px;\n    --b: 2px;\n}';
        const css = ':root {\n    --a: 1px;\n    --b: 3px;\n}';

        expect(cssChanges(css, base)).toEqual({
            count: 1,
            css: ':root {\n    --b: 3px;\n}'
        });
        expect(cssChanges(base, base).count).toBe(0);
    });
});

describe('Pixel avatars', () => {
    it('draws the same image for the same name and a different one for another', () => {
        expect(ditherImage('Sofia Davis')).toBe(ditherImage('Sofia Davis'));
        expect(ditherImage('Sofia Davis')).not.toBe(ditherImage('Jackson Lee'));
    });
});
