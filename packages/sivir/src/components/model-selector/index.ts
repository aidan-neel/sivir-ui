import type { Placement, PopoverTriggerProps } from '@sivir-ui/svelte/components/popover';
import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { Component, Snippet } from 'svelte';
import type { HTMLAttributes, HTMLInputAttributes } from 'svelte/elements';
import Root from './model-selector.svelte';
import Content from './model-selector-content.svelte';
import Detail from './model-selector-detail.svelte';
import Effort from './model-selector-effort.svelte';
import Empty from './model-selector-empty.svelte';
import Facts from './model-selector-facts.svelte';
import Favorite from './model-selector-favorite.svelte';
import Group from './model-selector-group.svelte';
import Item from './model-selector-item.svelte';
import List from './model-selector-list.svelte';
import Panel from './model-selector-panel.svelte';
import Providers from './model-selector-providers.svelte';
import Search from './model-selector-search.svelte';
import Title from './model-selector-title.svelte';
import Trigger from './model-selector-trigger.svelte';
import Value from './model-selector-value.svelte';

export type ModelSelectorEffort = {
    value: string;
    label: string;
};

export type ModelSelectorFact = {
    label: string;
    value: string;
};

export type ModelSelectorOption = {
    /** Unique id of the model, usually the one your API expects. */
    value: string;
    name: string;
    /** Groups the model in the list and names its filter. */
    provider: string;
    icon?: Component<{
        size?: number | string;
        class?: string;
    }>;
    /** Rows shown for the model in Detail, such as its context window. */
    facts?: ModelSelectorFact[];
    /** Effort levels from lowest to highest. Leave out for a model without them. */
    efforts?: ModelSelectorEffort[];
    /** Extra words that search matches. */
    keywords?: string[];
    disabled?: boolean;
};

export type ModelSelectorGroup = {
    label: string;
    favorites: boolean;
    models: ModelSelectorOption[];
};

export type ModelSelectorProps = {
    models: ModelSelectorOption[];
    value?: string;
    onValueChange?: (value: string) => void;
    /** The effort level in use. A model that lacks it falls back to its middle level. */
    effort?: string;
    onEffortChange?: (effort: string) => void;
    /** Values of the models listed first. */
    favorites?: string[];
    onFavoritesChange?: (favorites: string[]) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    placement?: Placement;
    children?: Snippet;
};

export type ModelSelectorTriggerProps = PopoverTriggerProps;

export type ModelSelectorValueProps = {
    placeholder?: string;
    children?: Snippet<
        [
            {
                model: ModelSelectorOption | undefined;
                effort: ModelSelectorEffort | undefined;
            }
        ]
    >;
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export type ModelSelectorContentProps = {
    'aria-label'?: string;
} & DefaultProps;

export type ModelSelectorPanelProps = DefaultProps;

export type ModelSelectorSearchProps = Omit<HTMLInputAttributes, 'value' | 'type' | 'children'>;

export type ModelSelectorProvidersProps = {
    /** Label of the filter that shows every provider. */
    allLabel?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ModelSelectorListProps = {
    /** Heading of the group that holds favorite models. */
    favoritesLabel?: string;
    children?: Snippet<
        [
            {
                groups: ModelSelectorGroup[];
            }
        ]
    >;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ModelSelectorGroupProps = {
    /** Visible heading. Without it, set `aria-label`. */
    heading?: string;
    'aria-label'?: string;
} & DefaultProps;

export type ModelSelectorItemProps = {
    /** The `value` of a model passed to Root. */
    value: string;
    /** Names the provider beside the model. */
    showProvider?: boolean;
    children?: Snippet<
        [
            {
                model: ModelSelectorOption;
                selected: boolean;
            }
        ]
    >;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ModelSelectorEmptyProps = DefaultProps;

export type ModelSelectorDetailProps = {
    children?: Snippet<
        [
            {
                model: ModelSelectorOption;
            }
        ]
    >;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ModelSelectorTitleProps = DefaultProps;

export type ModelSelectorFactsProps = {
    /** Label of the row that names the provider. */
    providerLabel?: string;
} & Omit<HTMLAttributes<HTMLDListElement>, 'children'>;

export type ModelSelectorEffortProps = {
    label?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type ModelSelectorFavoriteProps = {
    class?: string;
    'aria-label'?: string;
};

export {
    Content,
    Detail,
    Effort,
    Empty,
    Facts,
    Favorite,
    Group,
    Item,
    List,
    Panel,
    Providers,
    Root,
    Search,
    Title,
    Trigger,
    Value
};
