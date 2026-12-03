## Raised primary and outline buttons

Primary and outline `Button`s now draw their raised look from theme tokens. Primary
layers `--surface-button-primary` (a white light fading down the face) as a
background image over `bg-primary`, and composes
`inset 0 0 0 var(--border-size) var(--color-primary-stroke)` with
`--elevation-button-primary` (a rim mixed from the primary and foreground colors,
a top highlight, and a short drop shadow). Outline does the same with
`--surface-button-outline` and `--elevation-button-outline`.

When you build a custom control that should read as a primary or outline button,
use these tokens instead of writing your own shadows or gradients, and keep them in
the focus style: `focus-visible:shadow-[var(--focus-ring),var(--elevation-button-primary)]`.
Do not replace `background` on these buttons, since that drops the top light; set
`background-color` instead.

`chrome.controlShadows: false` (or `shadows: false`) sets
`--elevation-button-primary` to `0 0 transparent` and both `--surface-button-*`
tokens to `none`, so flat themes stay flat. `--elevation-button-primary` is never
`none`, because it sits inside a shadow list.

## Selection control borders

Checkbox and Radio Group both draw their unchecked border from `--color-input`. It is
deliberately stronger than `--color-border`, so an empty box or radio stays visible
against a card in dark mode. When a theme sets `--color-input`, keep it at about 3:1
against `--color-card`. Do not point it at `--color-border`, or unchecked controls fade
into the surface. Custom selection controls should use the same token.

## Menus return focus

Popover-based menus (Select, Dropdown Menu, and anything built on `Popover.Content`)
now return focus to their trigger when they close with focus inside the panel. Do not
add your own `trigger.focus()` on close, or focus moves twice.

## Destructive buttons and the focus ring

`variant="destructive"` is now a filled control built like primary: the error color mixed
85% with black, `--surface-button-primary` on top, and `--elevation-button-primary` under
an error-colored rim. Its text is white. If you used it as a soft inline danger link, use
a ghost Button with `text-[var(--color-error)]` instead. Modal and Alert Dialog confirm
buttons in an error state pick this up automatically.

`--focus-ring` is now two layers: a 2px `--color-card` gap, then a 2px ring that mixes
`--color-ring` with 60% `--color-primary`. Custom focus styles should keep composing
`var(--focus-ring)` first in the shadow list, as before.

## Disabled selection controls

Disabled Switch, Checkbox and Radio Group rows no longer fade the whole row. They dim the
control and its label, and leave the description at full `--color-foreground-muted`,
because the description usually says why the option is locked. Custom rows built from
these parts should do the same: put the disabled opacity on the control and label, never
on a wrapper around the description.

## Disabled filled buttons

`variant="primary"` and `variant="destructive"` no longer fade with `--opacity-disabled`
when disabled. They switch to `--color-secondary` with `--color-foreground-muted` text,
drop the raised surface image and shadow, and keep a `--color-border` hairline. Do not
add `opacity-*` to a disabled primary to "match" the old look, or the label fades twice.
Ghost, quiet, outline, secondary and panel buttons still use `--opacity-disabled`.
