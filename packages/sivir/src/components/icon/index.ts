import type { SVGAttributes } from 'svelte/elements';
import Icon from './icon.svelte';

/**
 * One icon as Hugeicons ships it: a list of `[tag, attributes]` pairs drawn
 * on a 24×24 grid, such as the default export of
 * `@hugeicons/core-free-icons/Search01Icon`.
 */
export type IconData = readonly (readonly [string, Readonly<Record<string, string | number>>])[];

export type IconProps = {
    icon: IconData;
    /** Width and height in pixels, or any CSS length. A `size-*` class overrides it. */
    size?: number | string;
    /** Replaces the stroke width of every stroked shape in the icon. */
    strokeWidth?: number | string;
} & Omit<SVGAttributes<SVGSVGElement>, 'children' | 'width' | 'height'>;

export { Icon };
export default Icon;
