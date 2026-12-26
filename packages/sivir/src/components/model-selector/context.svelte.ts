import { createContext } from '@sivir-ui/svelte/utils';
import type { ModelSelectorEffort, ModelSelectorOption } from '.';

export type ModelSelectorContext = {
    readonly id: string;
    readonly models: ModelSelectorOption[];
    /** Models left after the search and the provider filter. */
    readonly results: ModelSelectorOption[];
    readonly providers: string[];
    readonly favorites: string[];
    readonly selected: ModelSelectorOption | undefined;
    /** The model under the pointer or keyboard, which Detail describes. */
    readonly active: ModelSelectorOption | undefined;
    query: string;
    provider: string | undefined;
    list: HTMLElement | undefined;
    /** True while the arrow keys drive the list, so a resting pointer cannot take over. */
    keyboard: boolean;
    optionId: (value: string) => string;
    activate: (value: string) => void;
    move: (step: number) => void;
    moveTo: (index: number) => void;
    select: (value: string) => void;
    selectActive: () => void;
    effortFor: (model: ModelSelectorOption | undefined) => ModelSelectorEffort | undefined;
    setEffort: (model: ModelSelectorOption, effort: string) => void;
    toggleFavorite: (value: string) => void;
    close: () => void;
};

const { set: setModelSelectorContext, get: getModelSelectorContext } =
    createContext<ModelSelectorContext>('model-selector');

export { getModelSelectorContext, setModelSelectorContext };
