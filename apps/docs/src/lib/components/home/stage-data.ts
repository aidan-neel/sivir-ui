export type StageStatus = 'todo' | 'progress' | 'review' | 'done';

export type StageIssue = {
    id: string;
    title: string;
    area: string;
    status: StageStatus;
    assignee: string;
    updated: string;
};

export type StageCycle = {
    name: string;
    issues: readonly StageIssue[];
};

export const statusLabels: Record<StageStatus, string> = {
    todo: 'Todo',
    progress: 'In progress',
    review: 'In review',
    done: 'Done'
};

export const focalIssue = 'SIV-142';

type IssueRow = [
    number: number,
    title: string,
    area: string,
    status: StageStatus,
    assignee: string,
    updated: string
];

function toIssue([number, title, area, status, assignee, updated]: IssueRow): StageIssue {
    return {
        id: `SIV-${number}`,
        title,
        area,
        status,
        assignee,
        updated
    };
}

const activeRows: IssueRow[] = [
    [142, 'Trailing menu checkmarks', 'Select', 'review', 'MR', 'Nov 28'],
    [143, 'Overlay max-height bounds', 'Popover', 'done', 'TK', 'Nov 28'],
    [144, 'Standardize component docs', 'Docs', 'progress', 'IS', 'Nov 27'],
    [145, 'Generated API reference', 'Docs', 'done', 'MR', 'Nov 27'],
    [146, 'Scoped live theme presets', 'Themes', 'todo', 'JL', 'Nov 26'],
    [147, 'Keyboard focus restoration', 'Modal', 'todo', 'TK', 'Nov 25']
];

const nextRows: IssueRow[] = [
    [148, 'Right-to-left menu alignment', 'Menus', 'todo', 'IS', 'Nov 25'],
    [149, 'Streaming code block copy', 'Code block', 'todo', 'MR', 'Nov 24'],
    [150, 'Sheet drag to dismiss', 'Sheet', 'todo', 'JL', 'Nov 24'],
    [151, 'Combobox async results', 'Combobox', 'todo', 'TK', 'Nov 23'],
    [152, 'Reduced motion for gauges', 'Gauge', 'todo', 'IS', 'Nov 22'],
    [153, 'Tooltip touch behavior', 'Tooltip', 'todo', 'MR', 'Nov 22'],
    [154, 'Attachment upload progress', 'Attachment', 'todo', 'JL', 'Nov 21'],
    [155, 'Nested submenu hover intent', 'Menus', 'todo', 'TK', 'Nov 20'],
    [156, 'Color picker contrast hints', 'Color picker', 'todo', 'IS', 'Nov 20'],
    [157, 'Sidebar collapse shortcut', 'Sidebar', 'todo', 'MR', 'Nov 19'],
    [158, 'Reorder list autoscroll', 'Reorder list', 'todo', 'JL', 'Nov 18'],
    [159, 'Toast swipe direction', 'Toast', 'todo', 'TK', 'Nov 18'],
    [160, 'File diff word wrapping', 'File diff', 'todo', 'IS', 'Nov 17'],
    [161, 'Slider step labels', 'Slider', 'todo', 'MR', 'Nov 17'],
    [162, 'Command palette groups', 'Command', 'todo', 'JL', 'Nov 16'],
    [163, 'Tag input paste splitting', 'Tag input', 'todo', 'TK', 'Nov 15'],
    [164, 'Question card skip state', 'Question', 'todo', 'IS', 'Nov 14'],
    [165, 'Pagination compact mode', 'Pagination', 'todo', 'MR', 'Nov 14'],
    [166, 'Hover card safe area', 'Hover card', 'todo', 'JL', 'Nov 13'],
    [167, 'Composer slash commands', 'Composer', 'todo', 'TK', 'Nov 12'],
    [168, 'Gauge segment labels', 'Gauge', 'todo', 'IS', 'Nov 12'],
    [169, 'Breadcrumb overflow menu', 'Breadcrumb', 'todo', 'MR', 'Nov 11'],
    [170, 'Skeleton shimmer timing', 'Skeleton', 'todo', 'JL', 'Nov 11'],
    [171, 'Accordion deep links', 'Accordion', 'todo', 'TK', 'Nov 10']
];

export const activeCycle: StageCycle = {
    name: 'Active cycle',
    issues: activeRows.map(toIssue)
};

export const nextCycle: StageCycle = {
    name: 'Next cycle',
    issues: nextRows.map(toIssue)
};
