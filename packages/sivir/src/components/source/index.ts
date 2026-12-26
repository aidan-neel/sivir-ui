import type { DefaultProps } from '@sivir-ui/svelte/utils';
import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
import Root from './source.svelte';
import Claim from './source-claim.svelte';
import Content from './source-content.svelte';
import Description from './source-description.svelte';
import Icon from './source-icon.svelte';
import Item from './source-item.svelte';
import Label from './source-label.svelte';
import Pager from './source-pager.svelte';
import Quote from './source-quote.svelte';
import Title from './source-title.svelte';

export type SourceRootProps = {
    /** The cited page, or the first of several. Absolute http and https links open in a new tab unless `target` is set. */
    href: string;
    /** Whether the `Content` card is showing. Only has an effect when Root holds a `Content`. */
    open?: boolean;
    openDelay?: number;
    closeDelay?: number;
} & DefaultProps &
    Omit<HTMLAnchorAttributes, 'children' | 'href'>;

export type SourceIconProps = {
    /** Favicon or logo URL. A globe shows when it is missing or fails to load. */
    src?: string;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export type SourceLabelProps = DefaultProps & Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export type SourceClaimProps = DefaultProps & Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export type SourceContentProps = DefaultProps;

export type SourcePagerProps = {
    previousLabel?: string;
    nextLabel?: string;
} & Omit<DefaultProps, 'children'> &
    Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type SourceItemProps = {
    href: string;
} & DefaultProps &
    Omit<HTMLAnchorAttributes, 'children' | 'href'>;

export type SourceTitleProps = DefaultProps & Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export type SourceQuoteProps = DefaultProps & Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export type SourceDescriptionProps = DefaultProps &
    Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

export { Claim, Content, Description, Icon, Item, Label, Pager, Quote, Root, Title };
