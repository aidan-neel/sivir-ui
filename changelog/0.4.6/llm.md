# Menu and select check indicators

`DropdownMenu.CheckboxItem`, `DropdownMenu.RadioItem`, `ContextMenu.CheckboxItem`, `Select.Item`, and `Combobox.Item` all place the checkmark in a reserved trailing `size-4` slot on the right edge, separated from the label by `gap-3`. Labels align flush left across checked and unchecked items. Do not add left padding or hand-rolled right check icons to work around left-gutter indentation.

Because the inner content wrapper spreads direct children with `justify-between`, place an icon and its text label inside one `<span>` or `<div>` when combining them inside an indicator row, while leaving `DropdownMenu.Shortcut` or `ContextMenu.Shortcut` as a sibling so it aligns to the left of the check. `Combobox.Item` now wraps its label in an inner `<span>`, so query items by `role="option"` rather than relying on bare text directly inside the button.

These rows are one fixed-height line and no longer wrap their label: a label wider than the panel is clipped, with an ellipsis on `Combobox.Item`. Widen the content panel to fit the longest label. For a multi-line row, pass `class="h-auto whitespace-normal"` on the item; `Combobox.Item` labels always stay on one line.

# Default overlay max-height and scrolling

Every overlay surface now caps its height by default and scrolls vertically on overflow:

- `Popover.Content`, `HoverCard.Content`, `ColorPicker.Content`, and `NavigationMenu.Viewport` stay within the available viewport height and scroll vertically when content exceeds it.
- `DropdownMenu.Content`, `DropdownMenu.SubContent`, `ContextMenu.Content`, `ContextMenu.SubContent`, `Select.Content`, and `Combobox.Content` apply a default cap of 84 spacing units (never exceeding the available viewport height) and scroll inside a `ScrollArea`. Pass a `max-h-*` class on the content component to tighten or raise that cap.
- `Modal.Content`, `AlertDialog.Content`, and `Command.Content` cap their height at `min(85dvh, viewport - gutter - 2 * lift)` so tall dialogs stay inside the viewport on desktop and mobile. On `Modal.Content`, the close button now renders outside the scrolling surface so it stays pinned while the body scrolls; query dialog controls by role or `data-ui` rather than child index, and note that an unprefixed `top-*` override on `Modal.Content` now also applies at `md` breakpoints.
