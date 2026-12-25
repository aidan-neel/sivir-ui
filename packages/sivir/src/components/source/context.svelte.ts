import { createContext } from '@sivir-ui/svelte/utils';

type SourceEntry = {
    id: string;
    href: string;
};

export class SourceState {
    entries = $state<SourceEntry[]>([]);
    index = $state(0);
    paged = $state(false);

    readonly count = $derived(this.entries.length);
    readonly activeHref = $derived(this.paged ? this.entries[this.index]?.href : undefined);

    register(entry: SourceEntry) {
        this.entries = [...this.entries, entry];

        return () => {
            this.entries = this.entries.filter((item) => {
                return item.id !== entry.id;
            });
            this.index = Math.max(0, Math.min(this.index, this.entries.length - 1));
        };
    }

    page() {
        this.paged = true;

        return () => {
            this.paged = false;
            this.index = 0;
        };
    }

    isHidden(id: string) {
        return this.paged && this.entries[this.index]?.id !== id;
    }

    move(offset: number) {
        if (this.count === 0) {
            return;
        }

        this.index = (this.index + offset + this.count) % this.count;
    }
}

const { set: setSourceContext, get: getSourceContext } = createContext<SourceState>('source');

export { getSourceContext, setSourceContext };
