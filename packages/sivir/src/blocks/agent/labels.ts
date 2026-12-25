import type { AgentCall, AgentCallKind } from '.';

const liveVerbs: Record<AgentCallKind, string> = {
    search: 'Searching',
    read: 'Reading',
    edit: 'Editing',
    run: 'Running'
};

const doneVerbs: Record<AgentCallKind, string> = {
    search: 'Searched',
    read: 'Read',
    edit: 'Edited',
    run: 'Ran'
};

function counted(count: number, noun: string) {
    return `${count} ${noun}${count === 1 ? '' : 's'}`;
}

function fileCount(calls: AgentCall[], kind: AgentCallKind) {
    const files = calls.filter((call) => {
        return call.kind === kind;
    });

    return new Set(files.map((call) => call.target)).size;
}

export function callVerb(kind: AgentCallKind, running: boolean) {
    return running ? liveVerbs[kind] : doneVerbs[kind];
}

/** What the agent is doing now, such as Reading rate-limit.ts. */
export function liveStatus(calls: AgentCall[]) {
    const call = calls
        .filter((candidate) => {
            return candidate.status === 'running';
        })
        .at(-1);

    if (!call) {
        return 'Working';
    }
    if (call.kind === 'search') {
        return 'Searching the code';
    }
    if (call.kind === 'run') {
        return 'Running a command';
    }

    return `${liveVerbs[call.kind]} ${call.target.split('/').at(-1)}`;
}

/** What the run did, such as Read 2 files, edited 1 file, ran 2 commands. */
export function runSummary(calls: AgentCall[]) {
    const read = fileCount(calls, 'read');
    const edited = fileCount(calls, 'edit');
    const ran = calls.filter((call) => {
        return call.kind === 'run';
    }).length;
    const parts: string[] = [];

    if (read > 0) {
        parts.push(`read ${counted(read, 'file')}`);
    }
    if (edited > 0) {
        parts.push(`edited ${counted(edited, 'file')}`);
    }
    if (ran > 0) {
        parts.push(`ran ${counted(ran, 'command')}`);
    }

    const summary = parts.join(', ') || 'searched the code';

    return summary[0].toUpperCase() + summary.slice(1);
}

export function changedFilesLabel(count: number) {
    return `${counted(count, 'file')} changed`;
}
