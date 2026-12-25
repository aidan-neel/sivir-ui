export type TokenSample = 'color' | 'shadow' | 'radius' | 'font' | 'text';

export type TokenEntry = {
    name: `--${string}`;
    use: string;
    /** Shown for a token `ui.css` leaves unset. */
    fallback?: string;
};

export type TokenGroup = {
    id: string;
    label: string;
    sample: TokenSample;
    tokens: TokenEntry[];
};

export const tokenGroups: TokenGroup[] = [
    {
        id: 'color',
        label: 'Color',
        sample: 'color',
        tokens: [
            { name: '--color-background', use: 'The page' },
            { name: '--color-card', use: 'Cards, dialogs and inputs' },
            { name: '--color-panel', use: 'Toasts and floating controls' },
            { name: '--color-secondary', use: 'Quiet fills and hover states' },
            { name: '--color-foreground', use: 'Text and icons' },
            { name: '--color-foreground-muted', use: 'Secondary text' },
            { name: '--color-primary', use: 'Main actions and selection' },
            { name: '--color-on-primary', use: 'Text on the primary color' },
            { name: '--color-button-foreground', use: 'Text on every other button' },
            { name: '--color-border', use: 'Dividers and outlines' },
            { name: '--color-input', use: 'Radio button outlines' },
            { name: '--color-ring', use: 'Focus rings' }
        ]
    },
    {
        id: 'type',
        label: 'Type',
        sample: 'font',
        tokens: [
            { name: '--font-sans', use: 'Interface text' },
            { name: '--font-mono', use: 'Code' },
            { name: '--font-header', use: 'Headings' },
            { name: '--font-size-header', use: 'Titles inside components' },
            { name: '--font-weight-body', use: 'Body text' },
            { name: '--font-weight-label', use: 'Labels' },
            { name: '--font-weight-button', use: 'Buttons' }
        ]
    },
    {
        id: 'size',
        label: 'Radius and size',
        sample: 'radius',
        tokens: [
            { name: '--radius-sm', use: 'Checkboxes, shortcuts and inline code' },
            { name: '--radius-md', use: 'Toggles and tabs' },
            { name: '--radius-lg', use: 'Buttons, inputs and menu items' },
            { name: '--radius-xl', use: 'Dialogs, sheets and code blocks' },
            { name: '--sivir-space-unit', use: 'The unit all spacing is a multiple of' },
            { name: '--size-control-sm', use: 'Small controls' },
            { name: '--size-control-md', use: 'Default controls' },
            { name: '--size-control-lg', use: 'Large controls' },
            {
                name: '--size-button-sm',
                use: 'Small buttons only',
                fallback: 'Small control'
            },
            {
                name: '--size-button-md',
                use: 'Default buttons only',
                fallback: 'Default control'
            },
            {
                name: '--size-button-lg',
                use: 'Large buttons only',
                fallback: 'Large control'
            }
        ]
    },
    {
        id: 'motion',
        label: 'Motion',
        sample: 'text',
        tokens: [
            { name: '--motion-duration-hover', use: 'Hover changes' },
            { name: '--motion-duration-menu', use: 'Menu item changes' },
            { name: '--motion-duration-panel', use: 'Accordions, tabs and hover cards' },
            { name: '--motion-duration-sheet', use: 'Sidebar and navigation menu' }
        ]
    },
    {
        id: 'elevation',
        label: 'Elevation',
        sample: 'shadow',
        tokens: [
            { name: '--elevation-1', use: 'Cards' },
            { name: '--elevation-float', use: 'Menus and popovers' },
            { name: '--elevation-control', use: 'Alerts and pagination' },
            { name: '--elevation-modal', use: 'Dialogs' }
        ]
    }
];
