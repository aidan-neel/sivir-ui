<script lang="ts">
    import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';
    import { CHROME_SCOPE, chromeTheme, thumbnailScope } from '#lib/studio/chrome-theme.js';
    import { readRootCss, SCOPED_STYLE_ID, scopedThemeCss } from '#lib/studio/scoped-theme.js';

    $effect.pre(() => {
        const root = readRootCss();
        const style = document.createElement('style');

        style.id = SCOPED_STYLE_ID;
        style.textContent = [
            scopedThemeCss(root, chromeTheme, CHROME_SCOPE),
            ...builtInThemePresets.map((preset) => {
                return scopedThemeCss(root, preset, thumbnailScope(preset.slug));
            })
        ].join('\n');
        document.head.append(style);

        return () => {
            style.remove();
        };
    });
</script>
