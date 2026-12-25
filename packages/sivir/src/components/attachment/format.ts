export type FileKind =
    | 'image'
    | 'video'
    | 'audio'
    | 'archive'
    | 'code'
    | 'sheet'
    | 'text'
    | 'other';

const archiveExtensions = new Set(['zip', 'gz', 'tgz', 'tar', 'rar', '7z', 'bz2', 'xz']);
const codeExtensions = new Set([
    'js',
    'ts',
    'jsx',
    'tsx',
    'svelte',
    'json',
    'html',
    'css',
    'py',
    'rs',
    'go',
    'sh',
    'yml',
    'yaml',
    'toml',
    'xml'
]);
const sheetExtensions = new Set(['csv', 'tsv', 'xls', 'xlsx', 'ods', 'numbers']);
const textExtensions = new Set(['txt', 'md', 'log', 'pdf', 'doc', 'docx', 'rtf', 'odt', 'pages']);
const documentExtensions = new Set(['pdf', 'doc', 'docx', 'rtf', 'odt', 'pages']);
const tableDelimiters: Record<string, string> = {
    csv: ',',
    tsv: '\t'
};
const PREVIEW_BYTES = 2048;
const PREVIEW_LINES = 16;
const PREVIEW_COLUMNS = 4;

export type FileExcerpt =
    | {
          kind: 'text';
          text: string;
      }
    | {
          kind: 'table';
          rows: string[][];
      };

export function formatBytes(bytes: number) {
    if (bytes < 1024) {
        return `${bytes} B`;
    }

    const units = ['KB', 'MB', 'GB', 'TB'];
    let value = bytes / 1024;
    let unit = 0;

    while (value >= 1024 && unit < units.length - 1) {
        value /= 1024;
        unit += 1;
    }

    return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
}

export function splitFileName(name: string) {
    const dot = name.lastIndexOf('.');

    if (dot <= 0 || dot === name.length - 1) {
        return {
            base: name,
            extension: ''
        };
    }

    return {
        base: name.slice(0, dot),
        extension: name.slice(dot)
    };
}

function fileExtension(file: File) {
    return splitFileName(file.name).extension.slice(1).toLowerCase();
}

export function fileKind(file: File): FileKind {
    const type = file.type.toLowerCase();
    const extension = fileExtension(file);

    if (type.startsWith('image/')) {
        return 'image';
    }
    if (type.startsWith('video/') && !codeExtensions.has(extension)) {
        return 'video';
    }
    if (type.startsWith('audio/')) {
        return 'audio';
    }
    if (archiveExtensions.has(extension) || type.includes('zip') || type.includes('compressed')) {
        return 'archive';
    }
    if (sheetExtensions.has(extension) || type.includes('spreadsheet') || type === 'text/csv') {
        return 'sheet';
    }
    if (codeExtensions.has(extension) || type.includes('json') || type.includes('javascript')) {
        return 'code';
    }
    if (textExtensions.has(extension) || type.startsWith('text/') || type === 'application/pdf') {
        return 'text';
    }

    return 'other';
}

function splitRow(line: string, delimiter: string) {
    return line
        .split(delimiter)
        .slice(0, PREVIEW_COLUMNS)
        .map((cell) => {
            return cell.trim().replace(/^"|"$/g, '');
        });
}

/** Reads the start of a text file. Resolves to undefined for anything else, including binary data. */
export async function readExcerpt(file: File): Promise<FileExcerpt | undefined> {
    const kind = fileKind(file);
    const extension = fileExtension(file);
    const delimiter = tableDelimiters[extension];
    const readable =
        delimiter !== undefined ||
        kind === 'code' ||
        (kind === 'text' && !documentExtensions.has(extension) && file.type !== 'application/pdf');

    if (!readable) {
        return undefined;
    }

    const text = await file.slice(0, PREVIEW_BYTES).text();

    if (text.trim() === '' || text.includes('\0')) {
        return undefined;
    }

    const lines = text.split(/\r?\n/).slice(0, PREVIEW_LINES);

    if (delimiter === undefined) {
        return {
            kind: 'text',
            text: lines.join('\n')
        };
    }

    return {
        kind: 'table',
        rows: lines.filter(Boolean).map((line) => {
            return splitRow(line, delimiter);
        })
    };
}
