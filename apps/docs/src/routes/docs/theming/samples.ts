export const overrideCss = `@import '@sivir-ui/svelte/ui.css';

@theme {
  --color-primary: #155eef;
  --radius-lg: 0.55rem;
  --font-sans: 'DM Sans', sans-serif;
}

.dark {
  --color-primary: #7aa2ff;
}`;

export const themeImport = `@import '../lib/sivir/ui.css';
@import '../lib/sivir/theme.css';`;

export const classExample = '<Button class="w-full rounded-2xl">Continue</Button>';

export const dataUiExample = `[data-ui='button'][data-variant='primary'] {
  border-radius: 999px;
}`;

export const sourceExample = `src/lib/sivir/components/button/
├── button.svelte
├── index.ts
└── variants.ts`;

export const themeJson = `{
  "version": 4,
  "slug": "harbor",
  "name": "Harbor",
  "description": "Cool blue with square corners.",
  "brand": "#155eef",
  "neutral": "cool",
  "radius": "sharp",
  "density": "compact",
  "motion": "subtle",
  "fontSans": "'DM Sans', sans-serif",
  "fontMono": "'JetBrains Mono', monospace",
  "fontHeader": "var(--font-sans)",
  "foundation": {
    "light": { "background": "#f8fafc" },
    "dark": { "background": "#0d1118" }
  },
  "tokens": {
    "dark": { "--color-primary": "#7aa2ff" }
  },
  "chrome": { "surfaceShadows": false }
}`;

export const themeFields = [
    {
        term: 'neutral',
        text: 'Tint of the grays: cool, true or warm.'
    },
    {
        term: 'radius',
        text: 'none, sharp, default or rounded.'
    },
    {
        term: 'density',
        text: 'compact, default or comfortable.'
    },
    {
        term: 'motion',
        text: 'none, subtle, default or expressive. none turns off every animation.'
    },
    {
        term: 'foundation',
        text: 'Colors for light and dark: base, border, background, secondary, foreground, foregroundMuted, onPrimary and buttonForeground.'
    },
    {
        term: 'typography',
        text: 'headerSize, headerWeight, and roleWeights for body, label, button, badge and description.'
    },
    {
        term: 'tokens',
        text: 'Any CSS variable, under shared, light or dark.'
    },
    {
        term: 'chrome',
        text: 'The options below.'
    }
] as const;

export const chromeFlags = [
    {
        term: 'shadows',
        text: 'false removes every shadow.'
    },
    {
        term: 'surfaceShadows',
        text: 'false removes shadows from cards and floating menus.'
    },
    {
        term: 'controlShadows',
        text: 'false removes shadows from controls.'
    },
    {
        term: 'dialogShadows',
        text: 'false removes shadows from dialogs.'
    },
    {
        term: 'menuPaneling',
        text: 'false gives menus a plain border with no inset frame.'
    },
    {
        term: 'surfacePaneling',
        text: 'false makes modals, sheets, popovers, cards and code blocks one continuous surface.'
    },
    {
        term: 'travelingHighlight',
        text: 'false keeps the highlight on menu items but stops it sliding between them.'
    },
    {
        term: 'fancySwap',
        text: 'false makes icon and label swaps a plain crossfade.'
    },
    {
        term: 'primaryStroke',
        text: 'true adds an inner outline to primary buttons.'
    },
    {
        term: 'interactiveCursor',
        text: 'default or pointer.'
    },
    {
        term: 'triggerDistance',
        text: 'Pixels between a trigger and its menu, from 0 to 16. Starts at 8.'
    }
] as const;
