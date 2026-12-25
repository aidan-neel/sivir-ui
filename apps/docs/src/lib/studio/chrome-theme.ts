import { DEFAULT_THEME, type Theme } from '@sivir-ui/svelte/themes/theme';

export const CHROME_SCOPE = 'studio-chrome';

/**
 * Studio's own controls. Neutral on purpose: the only color on screen should come from the theme
 * being edited, and a theme with extreme values must never make its own editor unusable.
 */
export const chromeTheme: Theme = {
    ...DEFAULT_THEME,
    slug: 'studio-chrome',
    name: 'Studio',
    brand: '#262626',
    neutral: 'true',
    foundation: {
        light: {
            base: '#ffffff',
            border: '#e8e8e8',
            background: '#ffffff',
            secondary: '#f4f4f4',
            foreground: '#171717',
            foregroundMuted: '#666666',
            onPrimary: '#ffffff',
            buttonForeground: '#171717'
        },
        dark: {
            base: '#1c1c1c',
            border: '#323232',
            background: '#1c1c1c',
            secondary: '#2a2a2a',
            foreground: '#ededed',
            foregroundMuted: '#a0a0a0',
            onPrimary: '#171717',
            buttonForeground: '#ededed'
        }
    },
    tokens: {
        dark: {
            '--color-primary': '#ededed',
            '--color-primary-hover': '#d4d4d4'
        },
        shared: {
            '--sivir-space-unit': '4px',
            '--font-size-body': '13px',
            '--font-size-label': '13px',
            '--font-size-button': '13px'
        }
    }
};

export function thumbnailScope(slug: string): string {
    return `studio-theme-${slug}`;
}
