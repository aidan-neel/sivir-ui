import type { AgentCallKind } from '.';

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

export function callVerb(kind: AgentCallKind, running: boolean) {
    return running ? liveVerbs[kind] : doneVerbs[kind];
}

export function changedFilesLabel(count: number) {
    return `${count} ${count === 1 ? 'file' : 'files'} changed`;
}
