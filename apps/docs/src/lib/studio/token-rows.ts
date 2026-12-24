import {
    type AnimationTokenDefinition,
    animationTokenGroups,
    type ColorTokenDefinition,
    colorTokenGroups,
    type DetailTokenDefinition,
    detailTokenGroups,
    type SpacingTokenDefinition,
    spacingTokenGroups
} from '#lib/studio-advanced-tokens.js';

export type TokenRow =
    | {
          bucket: 'color';
          definition: ColorTokenDefinition;
      }
    | {
          bucket: 'spacing';
          definition: SpacingTokenDefinition;
      }
    | {
          bucket: 'animation';
          definition: AnimationTokenDefinition;
      }
    | {
          bucket: 'detail';
          definition: DetailTokenDefinition;
      };

export type TokenRowGroup = {
    label: string;
    rows: TokenRow[];
};

export type TokenSection = {
    id: string;
    label: string;
    groups: TokenRowGroup[];
};

export type LabeledRow = {
    row: TokenRow;
    label: string;
};

type TokenName = TokenRow['definition']['name'];

const colorRowGroups: TokenRowGroup[] = colorTokenGroups.map((group) => {
    return {
        label: group.label,
        rows: group.tokens.map((definition) => {
            return {
                bucket: 'color',
                definition
            };
        })
    };
});

const spacingRowGroups: TokenRowGroup[] = spacingTokenGroups.map((group) => {
    return {
        label: group.label,
        rows: group.tokens.map((definition) => {
            return {
                bucket: 'spacing',
                definition
            };
        })
    };
});

const animationRowGroups: TokenRowGroup[] = animationTokenGroups.map((group) => {
    return {
        label: group.label,
        rows: group.tokens.map((definition) => {
            return {
                bucket: 'animation',
                definition
            };
        })
    };
});

const detailRowGroups: TokenRowGroup[] = detailTokenGroups.map((group) => {
    return {
        label: group.label,
        rows: group.tokens.map((definition) => {
            return {
                bucket: 'detail',
                definition
            };
        })
    };
});

function pickGroups(groups: TokenRowGroup[], labels: string[]): TokenRowGroup[] {
    return labels.flatMap((label) => {
        const matching = groups.filter((group) => group.label === label);

        if (matching.length === 0) {
            return [];
        }

        return [
            {
                label,
                rows: matching.flatMap((group) => group.rows)
            }
        ];
    });
}

export const tokenSections: TokenSection[] = [
    {
        id: 'color',
        label: 'Color',
        groups: colorRowGroups
    },
    {
        id: 'type',
        label: 'Type',
        groups: pickGroups(detailRowGroups, ['Type scale', 'Line height', 'Letter spacing'])
    },
    {
        id: 'shape',
        label: 'Shape',
        groups: pickGroups(spacingRowGroups, ['Spacing', 'Controls', 'Corners', 'Stroke'])
    },
    {
        id: 'depth',
        label: 'Depth',
        groups: pickGroups([...spacingRowGroups, ...detailRowGroups], ['Shadows', 'Overlay'])
    },
    {
        id: 'motion',
        label: 'Motion',
        groups: animationRowGroups
    }
];

export const allTokenRows: TokenRow[] = [
    ...colorRowGroups,
    ...spacingRowGroups,
    ...animationRowGroups,
    ...detailRowGroups
].flatMap((group) => group.rows);

export const editableTokenNames: ReadonlySet<string> = new Set(
    allTokenRows.map((row) => row.definition.name)
);

export function tokenRow(name: TokenName): TokenRow {
    const row = allTokenRows.find((candidate) => candidate.definition.name === name);

    if (!row) {
        throw new Error(`Studio has no editable token named ${name}.`);
    }

    return row;
}

function labeled(fields: [TokenName, string][]): LabeledRow[] {
    return fields.map(([name, label]) => {
        return {
            row: tokenRow(name),
            label
        };
    });
}

export const statusColorRows = labeled([
    ['--color-success', 'Success'],
    ['--color-warning', 'Warning'],
    ['--color-error', 'Error']
]);

export const shapeRows = labeled([
    ['--sivir-space-unit', 'Density'],
    ['--size-button-md', 'Button height'],
    ['--padding-button-x', 'Button padding']
]);

export const menuMotionRows = labeled([
    ['--motion-duration-panel-in', 'In'],
    ['--motion-duration-panel-out', 'Out'],
    ['--motion-menu-blur', 'Blur'],
    ['--motion-menu-scale-start', 'Scale'],
    ['--motion-menu-origin', 'Scale from'],
    ['--motion-menu-opacity-start', 'Opacity'],
    ['--motion-menu-x', 'X offset'],
    ['--motion-menu-y', 'Y offset']
]);

export const modalMotionRows = labeled([
    ['--motion-duration-modal-in', 'In'],
    ['--motion-duration-modal-out', 'Out'],
    ['--motion-modal-blur', 'Blur'],
    ['--motion-modal-scale-start', 'Scale'],
    ['--motion-modal-opacity-start', 'Opacity'],
    ['--motion-modal-x', 'X offset'],
    ['--motion-modal-y', 'Y offset']
]);

export const controlMotionRows = labeled([
    ['--motion-duration-hover', 'Hover'],
    ['--motion-press-px', 'Press depth'],
    ['--motion-duration-swap', 'Text swap'],
    ['--motion-duration-switch', 'Switch'],
    ['--motion-switch-stretch', 'Switch stretch']
]);

export const textSizeRows = {
    body: tokenRow('--font-size-body'),
    label: tokenRow('--font-size-label'),
    button: tokenRow('--font-size-button'),
    badge: tokenRow('--font-size-badge')
};

export function tokenRowMatches(row: TokenRow, query: string): boolean {
    return [row.definition.label, row.definition.group, row.definition.name].some((text) => {
        return text.toLowerCase().includes(query);
    });
}
