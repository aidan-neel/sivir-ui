import { createContext } from '@sivir-ui/svelte/utils';

export type ToolContext = {
    get value(): string | undefined;
    get running(): boolean;
    get seconds(): number;
    toggle: (value: string) => void;
    callId: (value: string) => string;
    detailId: (value: string) => string;
    hasDetail: (value: string) => boolean;
    registerDetail: (value: string) => () => void;
};

const { set: setToolContext, get: getToolContext } = createContext<ToolContext>('tool');

function formatSeconds(seconds: number) {
    const whole = Math.max(0, Math.floor(seconds));

    if (whole < 60) {
        return `${whole}s`;
    }

    const minutes = Math.floor(whole / 60);
    const remainder = whole % 60;

    if (remainder === 0) {
        return `${minutes}m`;
    }

    return `${minutes}m ${remainder}s`;
}

export { formatSeconds, getToolContext, setToolContext };
