# Icons: Hugeicons through Icon

Sivir no longer ships or depends on `@lucide/svelte`. Stop importing from `@lucide/svelte/icons/*` in code that composes Sivir. Icons come from `@hugeicons/core-free-icons`, which exports each icon as plain data (a list of SVG shapes), not as a Svelte component. Render that data with Sivir's `Icon` component:

```svelte
<script lang="ts">
    import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<Icon icon={Search01Icon} size={16} />
```

Import each icon from its own deep path, as above, so only the icons you use are bundled. Do not add `@hugeicons/svelte`. Its component draws nothing until the browser mounts it, so icons would be missing from server-rendered HTML and would pop in after hydration. `Icon` renders the SVG on the server.

`Icon` takes `icon`, `size` (24 by default, a number of pixels or any CSS length), and `strokeWidth`, which replaces the 1.5 stroke on every stroked shape. All other attributes go to the `<svg>`. A `size-*` class overrides `size`. The SVG uses `currentColor`, so color it with a text class on the icon or its parent. It is `aria-hidden` unless you pass `aria-label`, `aria-labelledby`, or `role`. For an icon that carries meaning on its own, pass `role="img"` and `aria-label`. For an icon-only button, put the label on the button and leave the icon hidden.

Many Hugeicons have a number suffix, such as `Search01Icon`, `Settings01Icon`, `Delete02Icon`, and `ArrowRight02Icon`. Lucide-style names also exist in the free set, such as `CheckIcon`, `XIcon`, `ChevronDownIcon`, `PlusIcon`, `CopyIcon`, `InfoIcon`, and `LoaderCircleIcon`. Every export name ends in `Icon`. Check that the name exists in the package before using it, because a wrong deep import path fails at build time.

## Icons stored as data

When a list holds icons, store the icon data and render it with `Icon`. The old pattern of storing a Lucide component and rendering it as a tag no longer works:

```svelte
<!-- Before -->
{@const ItemIcon = item.icon}
<ItemIcon size={16} />

<!-- After -->
<Icon icon={item.icon} size={16} />
```

Type such fields as `IconData`, exported from `@sivir-ui/svelte/components/icon` and from the package root, not as `Component` or `typeof SomeIcon`.

## Badge

`Badge`'s `icon` prop now takes `IconData`. Change `icon={Tag}`, where `Tag` was a Lucide component, to `icon={Tag01Icon}` with `Tag01Icon` imported from `@hugeicons/core-free-icons/Tag01Icon`. `iconSize` still sets its size, 13 by default. Passing a Svelte component to `icon` is now a type error, and in untyped code it throws while rendering, because `Icon` reads the value as a list of shapes.

## Icon snippets

Components that take an icon snippet, such as `Tool.Call`, `Tool.Trigger`, `Reasoning.Step`, and the leading slot of `Input`, are unchanged. Put an `Icon` inside the snippet: `{#snippet icon()}<Icon icon={TerminalIcon} />{/snippet}`. The containers size their SVGs, so you usually do not need `size`.

# The Sivir theme

The default `sivir` preset now models a dense desktop workspace. In dark mode the frame and sidebar are `#09090a` (`--color-sidebar`), the page is an inset panel at `#121213` (`--color-background`), and raised surfaces such as cards and menus sit at `#1a1a1b` and above. Edges are hairlines: an inset light ring plus a dark outer outline, through the existing `--elevation-*` tokens. Controls are 28px, the body is Inter at 13.5px, buttons are 13px at weight 400, and the primary button is weight 500 with a gradient sheen.

Build app shells with `Sidebar.Root`, `Sidebar.Panel`, and `Sidebar.Inset`. The panel and the frame around the inset share `--color-sidebar`. The inset gets `--sidebar-inset-gap` of margin, `--sidebar-inset-radius` corners, and `--color-sidebar-inset` as its fill, so the page reads as a raised sheet beside the navigation. Do not hand-draw that frame with your own margin, border, and radius around the main content, and do not paint the sidebar with `bg-card` or `bg-background`. These tokens are optional. Themes that do not set them keep the old look, because each one falls back to the value the component used before: `--color-background` for the sidebar, `calc(var(--spacing) * 64)` for the width, `--color-card` for the inset fill, `calc(var(--spacing) * 2)` for the gap, and `--radius-xl` for the corners.

Themes can now style the primary button separately. `--fill-button-primary` is a background image layered over `--color-primary`, such as a subtle top-to-bottom gradient. `--elevation-button-primary` replaces its stroke shadow, and `--font-weight-button-primary` sets its weight. Leave them unset to keep the flat primary button. Likewise, `--fill-badge-secondary` replaces the secondary Badge's `--color-secondary` fill. The Sivir preset sets it to a translucent wash (7% white in dark mode, 6% black in light mode) so a neutral badge stays visible on cards as well as on the page.
