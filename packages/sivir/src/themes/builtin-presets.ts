import { DEFAULT_THEME, THEME_VERSION, type Theme } from './theme';

type CodePalette = {
    comment: string;
    keyword: string;
    string: string;
    number: string;
    function: string;
    property: string;
    builtin: string;
    entity: string;
    meta: string;
};

function codeTokens(palette: CodePalette): Record<string, string> {
    return {
        '--color-code-comment': palette.comment,
        '--color-code-keyword': palette.keyword,
        '--color-code-string': palette.string,
        '--color-code-number': palette.number,
        '--color-code-function': palette.function,
        '--color-code-property': palette.property,
        '--color-code-builtin': palette.builtin,
        '--color-code-entity': palette.entity,
        '--color-code-meta': palette.meta
    };
}

export const magicTheme: Theme = {
    version: THEME_VERSION,
    slug: 'magic',
    name: 'Magic',
    description: 'Sivir default — a calm, warm-neutral interface system.',
    brand: '#0033ff',
    neutral: 'warm',
    radius: 'default',
    density: 'compact',
    motion: 'subtle',
    fontSans: "'Geist', sans-serif",
    fontMono: "'JetBrains Mono', monospace",
    fontHeader: 'var(--font-sans)',
    publisher: 'Sivir UI',
    foundation: {
        light: {
            base: '#ffffff',
            border: '#e8e8ea',
            background: '#f4f4f4',
            secondary: '#ebebeb',
            foreground: '#1c1c1b',
            foregroundMuted: '#737373',
            onPrimary: '#ffffff',
            buttonForeground: '#1c1c1b'
        },
        dark: {
            base: '#171717',
            border: '#27272a',
            background: '#101010',
            secondary: '#1b1b1b',
            foreground: '#ededed',
            foregroundMuted: '#878787',
            onPrimary: '#ffffff',
            buttonForeground: '#ededed'
        }
    },
    tokens: {
        shared: {
            '--radius-lg': '8px',
            '--radius-md': '6px',
            '--radius-sm': '4px',
            '--radius-xl': '12px',
            '--motion-modal-blur': '0px',
            '--motion-menu-scale-start': '0.9',
            '--motion-menu-blur': '0px',
            '--motion-modal-scale-start': '0.9',
            '--motion-duration-panel-out': '170ms',
            '--motion-duration-panel-in': '120ms',
            '--motion-duration-modal-in': '180ms',
            '--motion-menu-origin': 'top'
        }
    },
    typography: {
        headerSize: 16,
        headerWeight: '600',
        roleWeights: {
            body: '500',
            label: '500',
            button: '500',
            badge: '500',
            description: '500'
        }
    },
    chrome: {
        surfaceShadows: true,
        controlShadows: false,
        dialogShadows: true,
        travelingHighlight: false,
        menuPaneling: false,
        surfacePaneling: false,
        primaryStroke: false,
        interactiveCursor: 'default'
    }
};

export const profitableTheme: Theme = {
    version: THEME_VERSION,
    slug: 'profitable',
    name: 'Profitable',
    description: 'Calm warm-neutral system with a graphite accent, Geist type, and flat surfaces.',
    brand: '#333333',
    neutral: 'warm',
    radius: 'rounded',
    density: 'default',
    motion: 'default',
    fontSans: "'Geist', sans-serif",
    fontMono: "'Roboto Mono', monospace",
    fontHeader: 'var(--font-sans)',
    publisher: 'Sivir UI',
    foundation: {
        light: {
            base: '#ffffff',
            border: '#e8e8e6',
            background: '#fcfcfc',
            secondary: '#efefee',
            foreground: '#1c1c1b',
            foregroundMuted: '#737373',
            onPrimary: '#ffffff',
            buttonForeground: '#1c1c1b'
        },
        dark: {
            base: '#171717',
            border: '#2a2a2a',
            background: '#0a0a0a',
            secondary: '#252525',
            foreground: '#ededed',
            foregroundMuted: '#a3a3a3',
            onPrimary: '#242424',
            buttonForeground: '#ededed'
        }
    },
    tokens: {
        dark: {
            '--color-primary': '#e8e8e8',
            '--color-primary-hover': 'color-mix(in srgb, #e8e8e8 78%, black)',
            '--color-ring': 'color-mix(in srgb, #e8e8e8 30%, transparent)'
        },
        shared: {
            '--sivir-space-unit': '3.4px',
            '--radius-lg': '12px',
            '--radius-md': '10px',
            '--radius-xl': '14px',
            '--radius-sm': '7px',
            '--motion-duration-hover': '120ms',
            '--motion-duration-menu': '90ms',
            '--motion-duration-panel': '130ms',
            '--motion-duration-sheet': '130ms',
            '--motion-duration-overlay': '120ms',
            '--motion-menu-x': '2px',
            '--motion-menu-y': '2px',
            '--motion-menu-scale-start': '0.98',
            '--motion-menu-blur': '0px',
            '--motion-modal-x': '2px',
            '--motion-modal-y': '2px',
            '--motion-modal-scale-start': '0.98',
            '--motion-modal-blur': '0px',
            '--motion-panel-y': '2px',
            '--motion-panel-scale-start': '0.98',
            '--motion-step-x': '0px',
            '--motion-step-blur': '0px',
            '--motion-press-px': '0px',
            '--motion-duration-panel-in': '130ms',
            '--motion-duration-panel-out': '70ms',
            '--motion-duration-modal-in': '130ms',
            '--motion-duration-modal-out': '70ms',
            '--motion-duration-step-in': '130ms',
            '--motion-duration-step-out': '70ms',
            '--motion-duration-toast-in': '130ms',
            '--motion-duration-toast-out': '70ms',
            '--motion-duration-sheet-out': '70ms'
        }
    },
    typography: {
        headerSize: 16,
        headerWeight: '600',
        roleWeights: {
            body: '400',
            label: '500',
            button: '500',
            badge: '500',
            description: '400'
        }
    },
    chrome: {
        surfaceShadows: false,
        controlShadows: false,
        dialogShadows: true,
        menuPaneling: false,
        surfacePaneling: false,
        primaryStroke: false,
        interactiveCursor: 'default'
    }
};

export const ravenTheme: Theme = {
    version: THEME_VERSION,
    slug: 'raven',
    name: 'Raven',
    description: 'True-black timeline surfaces, hairline borders, and a bright blue accent.',
    brand: '#1d9bf0',
    neutral: 'cool',
    radius: 'default',
    density: 'default',
    motion: 'expressive',
    fontSans: "'Figtree', sans-serif",
    fontMono: "'JetBrains Mono', monospace",
    fontHeader: 'var(--font-sans)',
    publisher: 'Sivir UI',
    foundation: {
        light: {
            base: '#ffffff',
            border: '#eff3f4',
            background: '#ffffff',
            secondary: '#f7f9f9',
            foreground: '#0f1419',
            foregroundMuted: '#536471',
            onPrimary: '#ffffff',
            buttonForeground: '#0f1419'
        },
        dark: {
            base: '#000000',
            border: '#2f3336',
            background: '#000000',
            secondary: '#16181c',
            foreground: '#e7e9ea',
            foregroundMuted: '#71767b',
            onPrimary: '#ffffff',
            buttonForeground: '#e7e9ea'
        }
    },
    tokens: {
        light: {
            '--color-input': '#cfd9de'
        },
        dark: {
            '--color-input': '#333639'
        },
        shared: {
            '--radius-sm': '4px',
            '--radius-md': '6px',
            '--radius-lg': '8px',
            '--radius-xl': '12px',
            '--motion-duration-hover': '160ms',
            '--motion-duration-menu': '140ms',
            '--motion-duration-panel': '200ms',
            '--motion-duration-sheet': '300ms',
            '--motion-duration-overlay': '180ms',
            '--motion-duration-modal-in': '240ms',
            '--motion-duration-modal-out': '160ms',
            '--motion-menu-y': '0px',
            '--motion-menu-scale-start': '0.9',
            '--motion-menu-blur': '0px',
            '--motion-modal-y': '0px',
            '--motion-modal-scale-start': '0.88',
            '--motion-modal-blur': '0px',
            '--motion-step-x': '24px',
            '--motion-step-blur': '0px',
            '--motion-press-px': '1px'
        }
    },
    typography: {
        headerSize: 17,
        headerWeight: '700',
        roleWeights: {
            body: '500',
            label: '500',
            button: '700',
            badge: '600',
            description: '500'
        }
    },
    chrome: {
        surfaceShadows: false,
        controlShadows: false,
        dialogShadows: true,
        travelingHighlight: false,
        menuPaneling: false,
        surfacePaneling: false,
        primaryStroke: false,
        interactiveCursor: 'pointer'
    }
};

export const sivirTheme: Theme = {
    version: THEME_VERSION,
    slug: 'sivir',
    name: 'Sivir',
    description:
        'Dense near-black workspace: a chrome sidebar beside an inset page, hairline edges, 28px controls, and one blue primary.',
    brand: '#2f6bf0',
    neutral: 'true',
    radius: 'default',
    density: 'compact',
    motion: 'subtle',
    fontSans: "'Inter', sans-serif",
    fontMono: "'Geist Mono', 'JetBrains Mono', monospace",
    fontHeader: 'var(--font-sans)',
    publisher: 'Sivir UI',
    foundation: {
        light: {
            base: '#ffffff',
            border: '#e6e6e7',
            background: '#fafafb',
            secondary: '#ececee',
            foreground: '#1e1e20',
            foregroundMuted: '#5c5c5e',
            onPrimary: '#ffffff',
            buttonForeground: '#1e1e20'
        },
        dark: {
            base: '#1a1a1b',
            border: '#252526',
            background: '#121213',
            secondary: '#1e1e1f',
            foreground: '#ebebec',
            foregroundMuted: '#99999a',
            onPrimary: '#ffffff',
            buttonForeground: '#ebebec'
        }
    },
    tokens: {
        light: {
            '--color-input': '#dededf',
            '--color-border-strong': '#d4d4d5',
            '--color-field': '#ffffff',
            '--color-sidebar': '#f2f2f4',
            '--fill-badge-secondary': 'rgb(0 0 0 / 0.06)',
            '--color-ring': 'rgb(30 30 32 / 0.52)',
            '--color-overlay': 'rgb(0 0 0 / 0.4)',
            '--color-tooltip': '#ffffff',
            '--color-tooltip-foreground': '#1e1e20',
            '--color-success': '#136a2d',
            '--color-warning': '#805300',
            '--color-error': '#ac2723',
            '--color-info': '#1d4ed8',
            '--elevation-1': 'inset 0 0 0 1px rgb(0 0 0 / 0.03)',
            '--elevation-float':
                '0 0 0 1px rgb(0 0 0 / 0.06), 0 3px 9px rgb(0 0 0 / 0.06), 0 12px 32px rgb(0 0 0 / 0.08)',
            '--elevation-modal':
                '0 0 0 1px rgb(0 0 0 / 0.06), 0 6px 24px rgb(0 0 0 / 0.08), 0 24px 64px rgb(0 0 0 / 0.12)',
            '--elevation-control': 'inset 0 0 0 1px rgb(0 0 0 / 0.1)',
            '--elevation-button-outline':
                'inset 0 0 0 1px rgb(0 0 0 / 0.1), 0 1px 2px rgb(0 0 0 / 0.04)',
            '--elevation-button-primary':
                'inset 0 1px 0 rgb(255 255 255 / 0.14), 0 0 0 1px color-mix(in oklab, var(--color-primary) 86%, black), 0 1px 2px rgb(0 0 0 / 0.1)',
            ...codeTokens({
                comment: '#646466',
                keyword: '#1d4ed8',
                string: '#8a5a00',
                number: '#0f766e',
                function: '#7a3fb0',
                property: '#1d4ed8',
                builtin: '#0f766e',
                entity: '#7a3fb0',
                meta: '#646466'
            })
        },
        dark: {
            '--color-input': '#2e2e2f',
            '--color-border-strong': '#383839',
            '--color-field': '#1a1a1b',
            '--color-sidebar': '#09090a',
            '--fill-badge-secondary': 'rgb(255 255 255 / 0.07)',
            '--color-ring': 'rgb(235 235 236 / 0.42)',
            '--color-overlay': 'rgb(0 0 0 / 0.55)',
            '--color-tooltip': '#222223',
            '--color-tooltip-foreground': '#ebebec',
            '--color-success': '#62e0a6',
            '--color-warning': '#f8c46b',
            '--color-error': '#ff8a8f',
            '--color-info': '#8dbbff',
            '--elevation-1': 'inset 0 1px 0 rgb(255 255 255 / 0.05), 0 0 0 1px rgb(0 0 0 / 0.42)',
            '--elevation-float':
                'inset 0 0 0 1px rgb(255 255 255 / 0.06), 0 0 0 1px rgb(0 0 0 / 0.42), 0 3px 8px rgb(0 0 0 / 0.22), 0 12px 32px rgb(0 0 0 / 0.3)',
            '--elevation-modal':
                'inset 0 0 0 1px rgb(255 255 255 / 0.06), 0 0 0 1px rgb(0 0 0 / 0.42), 0 6px 18px rgb(0 0 0 / 0.3), 0 24px 64px rgb(0 0 0 / 0.42)',
            '--elevation-control':
                'inset 0 0 0 1px rgb(255 255 255 / 0.1), 0 0 0 1px rgb(0 0 0 / 0.42)',
            '--elevation-button-outline':
                'inset 0 0 0 1px rgb(255 255 255 / 0.1), inset 0 1px 0 rgb(255 255 255 / 0.05), 0 0 0 1px rgb(0 0 0 / 0.42), 0 1px 2px rgb(0 0 0 / 0.3)',
            '--elevation-button-primary':
                'inset 0 1px 0 rgb(255 255 255 / 0.3), 0 0 0 1px rgb(0 0 0 / 0.5), 0 2px 4px rgb(0 0 0 / 0.32)',
            ...codeTokens({
                comment: '#939394',
                keyword: '#8fb4f0',
                string: '#d9c59a',
                number: '#86d0c1',
                function: '#cdb4f2',
                property: '#8fb4f0',
                builtin: '#86d0c1',
                entity: '#cdb4f2',
                meta: '#939394'
            })
        },
        shared: {
            '--sivir-space-unit': '3.5px',
            '--radius-sm': '6px',
            '--radius-md': '7px',
            '--radius-lg': '8px',
            '--radius-xl': '12px',
            '--size-control-sm': '24px',
            '--size-control-md': '28px',
            '--size-control-lg': '32px',
            '--size-icon-md': '28px',
            '--size-button-sm': '26px',
            '--size-button-md': '30px',
            '--size-button-lg': '34px',
            '--padding-button-x': '9px',
            '--font-size-body': '13.5px',
            '--font-size-label': '13px',
            '--font-size-button': '13px',
            '--font-size-badge': '11.5px',
            '--font-size-meta': '12px',
            '--font-weight-button-primary': '500',
            '--focus-ring': '0 0 0 2px var(--color-ring)',
            '--overlay-blur': '0px',
            '--overlay-brightness': '1',
            '--color-primary-hover': 'color-mix(in oklab, var(--color-primary) 90%, black)',
            '--color-sidebar-inset': 'var(--color-background)',
            '--sidebar-width': '248px',
            '--sidebar-inset-gap': '8px',
            '--sidebar-inset-radius': '12px',
            '--fill-button-primary':
                'linear-gradient(180deg, rgb(255 255 255 / 0.06), rgb(255 255 255 / 0))',
            '--motion-duration-step-in': '30ms',
            '--motion-duration-step-out': '60ms',
            '--motion-duration-panel-in': '150ms',
            '--motion-duration-panel-out': '110ms',
            '--motion-duration-modal-in': '180ms',
            '--motion-duration-modal-out': '130ms',
            '--motion-duration-press': '60ms',
            '--motion-duration-item': '0ms',
            '--motion-menu-y': '0px',
            '--motion-menu-blur': '0px',
            '--motion-modal-x': '0px',
            '--motion-modal-y': '0px',
            '--motion-modal-scale-start': '0.97',
            '--motion-modal-blur': '0px',
            '--motion-panel-y': '0px',
            '--motion-panel-scale-start': '0.97',
            '--motion-step-x': '0px',
            '--motion-step-blur': '0px',
            '--motion-press-px': '0px',
            '--motion-duration-switch': '180ms',
            '--motion-menu-x': '0px',
            '--motion-menu-scale-start': '0.97',
            '--motion-duration-swap': '140ms',
            '--motion-switch-stretch': '0.5',
            '--motion-duration-hover': '120ms',
            '--motion-slider-stretch': '0',
            '--motion-menu-origin': 'top left'
        }
    },
    typography: {
        headerSize: 15,
        headerWeight: '600',
        roleWeights: {
            body: '400',
            label: '400',
            button: '400',
            badge: '500',
            description: '400'
        }
    },
    chrome: {
        surfaceShadows: true,
        controlShadows: true,
        dialogShadows: true,
        fancySwap: false,
        menuPaneling: false,
        surfacePaneling: false,
        primaryStroke: false,
        interactiveCursor: 'default'
    }
};

export const clawdTheme: Theme = {
    version: THEME_VERSION,
    slug: 'clawd',
    name: 'Clawd',
    description: 'Compact warm-dark workspace with a clay accent, flat chrome, and tight radii.',
    brand: '#292929',
    neutral: 'warm',
    radius: 'default',
    density: 'compact',
    motion: 'subtle',
    fontSans: "'DM Sans', sans-serif",
    fontMono: "'JetBrains Mono', monospace",
    fontHeader: 'var(--font-sans)',
    publisher: 'Sivir UI',
    foundation: {
        light: {
            base: '#fffefb',
            border: '#e8e6dc',
            background: '#faf9f5',
            secondary: '#f0eee6',
            foreground: '#141413',
            foregroundMuted: '#73726c',
            onPrimary: '#ffffff',
            buttonForeground: '#141413'
        },
        dark: {
            base: '#262624',
            border: '#30302e',
            background: '#131314',
            secondary: '#30302e',
            foreground: '#faf9f5',
            foregroundMuted: '#a1a09a',
            onPrimary: '#000000',
            buttonForeground: '#faf9f5'
        }
    },
    tokens: {
        light: {
            '--color-input': '#dcd9cc',
            ...codeTokens({
                comment: '#8c8779',
                keyword: '#b5452a',
                string: '#5a7a3a',
                number: '#a5651b',
                function: '#7a5a9e',
                property: '#3f6b8c',
                builtin: '#c26a2c',
                entity: '#5a7a3a',
                meta: '#8c8779'
            })
        },
        dark: {
            '--color-primary': '#e8e8e8',
            '--color-primary-hover': 'color-mix(in srgb, #e8e8e8 78%, black)',
            '--color-ring': 'color-mix(in srgb, #e8e8e8 30%, transparent)',
            '--color-input': '#3d3d3a',
            ...codeTokens({
                comment: '#8c8779',
                keyword: '#e8917a',
                string: '#a6c47f',
                number: '#e0b062',
                function: '#c0a2e3',
                property: '#8fbbdb',
                builtin: '#eba26a',
                entity: '#a6c47f',
                meta: '#8c8779'
            })
        },
        shared: {
            '--motion-duration-step-in': '30ms',
            '--motion-duration-step-out': '60ms',
            '--motion-duration-panel-in': '30ms',
            '--motion-duration-panel-out': '60ms',
            '--motion-duration-modal-in': '30ms',
            '--motion-duration-modal-out': '60ms',
            '--motion-duration-press': '40ms',
            '--motion-duration-item': '0ms',
            '--motion-menu-x': '2px',
            '--motion-menu-y': '2px',
            '--motion-menu-scale-start': '1',
            '--motion-menu-blur': '0px',
            '--motion-modal-x': '2px',
            '--motion-modal-y': '2px',
            '--motion-modal-scale-start': '1',
            '--motion-modal-blur': '0px',
            '--motion-panel-y': '2px',
            '--motion-panel-scale-start': '0.98',
            '--motion-step-x': '0px',
            '--motion-step-blur': '0px',
            '--motion-press-px': '0px',
            '--motion-duration-switch': '0ms',
            '--motion-switch-stretch': '0',
            '--motion-duration-gauge': '0ms'
        }
    },
    typography: {
        headerSize: 16,
        headerWeight: '600',
        roleWeights: {
            body: '500',
            label: '500',
            button: '600',
            badge: '500',
            description: '500'
        }
    },
    chrome: {
        surfaceShadows: false,
        controlShadows: false,
        dialogShadows: true,
        travelingHighlight: false,
        fancySwap: false,
        menuPaneling: false,
        surfacePaneling: false,
        primaryStroke: false,
        interactiveCursor: 'default'
    }
};

export const inspirationTheme: Theme = {
    version: THEME_VERSION,
    slug: 'inspiration',
    name: 'Inspiration',
    description: 'Violet primary, sharp corners, heavier type, and quick, unblurred menus.',
    brand: '#bc3afc',
    neutral: 'warm',
    radius: 'sharp',
    density: 'default',
    motion: 'expressive',
    fontSans: "'Inter', sans-serif",
    fontMono: "'JetBrains Mono', monospace",
    fontHeader: 'var(--font-sans)',
    publisher: 'Sivir UI',
    foundation: {
        light: {
            base: '#ffffff',
            border: '#ddddda',
            background: '#fdfdfc',
            secondary: '#f0f0ef',
            foreground: '#1f1f1e',
            foregroundMuted: '#808080',
            onPrimary: '#ffffff',
            buttonForeground: '#1c1c1b'
        },
        dark: {
            base: '#171717',
            border: '#2a2a2a',
            background: '#0a0a0a',
            secondary: '#252525',
            foreground: '#ededed',
            foregroundMuted: '#a3a3a3',
            onPrimary: '#ffffff',
            buttonForeground: '#ededed'
        }
    },
    tokens: {
        dark: {
            '--color-primary': '#be3dff',
            '--color-primary-hover': 'color-mix(in srgb, #be3dff 78%, black)',
            '--color-ring': 'color-mix(in srgb, #be3dff 30%, transparent)'
        },
        shared: {
            '--radius-sm': '4px',
            '--radius-md': '5px',
            '--radius-lg': '6px',
            '--radius-xl': '8px',
            '--motion-press-px': '2px',
            '--motion-menu-origin': 'top',
            '--motion-menu-scale-start': '1',
            '--motion-menu-blur': '0px',
            '--motion-duration-panel-out': '160ms',
            '--motion-duration-panel-in': '190ms',
            '--motion-menu-y': '3px',
            '--motion-duration-hover': '70ms',
            '--motion-duration-swap': '0ms',
            '--motion-duration-switch': '160ms',
            '--motion-switch-stretch': '0.8'
        }
    },
    typography: {
        headerSize: 16,
        headerWeight: '600',
        roleWeights: {
            body: '500',
            label: '600',
            button: '600',
            badge: '600',
            description: '500'
        }
    },
    chrome: {
        surfaceShadows: true,
        controlShadows: true,
        dialogShadows: true,
        travelingHighlight: false,
        fancySwap: false,
        menuPaneling: false,
        surfacePaneling: false,
        primaryStroke: true,
        interactiveCursor: 'pointer'
    }
};

export const governmentTheme: Theme = {
    version: THEME_VERSION,
    slug: 'government',
    name: 'Government',
    description:
        'Square corners, flat hairline surfaces, near-zero motion, and a single amber accent.',
    brand: '#fbb724',
    neutral: 'cool',
    radius: 'none',
    density: 'compact',
    motion: 'none',
    fontSans: "'Inter', sans-serif",
    fontMono: "'JetBrains Mono', monospace",
    fontHeader: 'var(--font-sans)',
    publisher: 'Sivir UI',
    foundation: {
        light: {
            base: '#ffffff',
            border: '#d5d9de',
            background: '#f1f3f5',
            secondary: '#e6e9ed',
            foreground: '#14171a',
            foregroundMuted: '#5b6570',
            onPrimary: '#14171a',
            buttonForeground: '#14171a'
        },
        dark: {
            base: '#14171a',
            border: '#2b3036',
            background: '#0b0d0f',
            secondary: '#1d2125',
            foreground: '#e3e6e9',
            foregroundMuted: '#8b949e',
            onPrimary: '#14171a',
            buttonForeground: '#e3e6e9'
        }
    },
    tokens: {
        shared: {
            '--motion-duration-hover': '0ms',
            '--motion-duration-menu': '0ms',
            '--motion-duration-panel': '0ms',
            '--motion-duration-sheet': '0ms',
            '--motion-duration-overlay': '0ms',
            '--motion-duration-panel-in': '0ms',
            '--motion-duration-panel-out': '0ms',
            '--motion-duration-modal-in': '0ms',
            '--motion-duration-modal-out': '0ms',
            '--motion-duration-step-in': '0ms',
            '--motion-duration-step-out': '0ms',
            '--motion-duration-toast-in': '60ms',
            '--motion-duration-toast-out': '0ms',
            '--motion-duration-sheet-out': '0ms',
            '--motion-menu-x': '0px',
            '--motion-menu-y': '0px',
            '--motion-menu-scale-start': '1',
            '--motion-menu-blur': '0px',
            '--motion-modal-x': '0px',
            '--motion-modal-y': '0px',
            '--motion-modal-scale-start': '1',
            '--motion-modal-blur': '0px',
            '--motion-panel-y': '0px',
            '--motion-panel-scale-start': '1',
            '--motion-step-x': '0px',
            '--motion-step-blur': '0px',
            '--motion-press-px': '0px'
        }
    },
    typography: {
        headerSize: 15,
        headerWeight: '600',
        roleWeights: {
            body: '400',
            label: '500',
            button: '500',
            badge: '500',
            description: '400'
        }
    },
    chrome: {
        surfaceShadows: false,
        controlShadows: false,
        dialogShadows: false,
        travelingHighlight: false,
        menuPaneling: false,
        surfacePaneling: false,
        primaryStroke: false,
        interactiveCursor: 'default'
    }
};

export const builtInThemePresets: readonly Theme[] = [
    sivirTheme,
    DEFAULT_THEME,
    magicTheme,
    profitableTheme,
    ravenTheme,
    clawdTheme,
    inspirationTheme,
    governmentTheme
];

export const defaultTheme = DEFAULT_THEME;
