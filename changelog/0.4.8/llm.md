# Flat surfaces

Every Sivir container is now one surface with one hairline border. Before 0.4.8 the base look drew an inset frame: an outer border, a tinted 2px or 4px gap, and an inner surface with its own edge. That look is removed from every theme and cannot be turned back on.

`.sivir-card-frame`, `.sivir-modal-frame` and `.sivir-inset-frame` still exist. They draw the border, the radius and the `--color-card` background, with no padding or gap. `.sivir-card-surface` and `.sivir-inset-surface` only match the inner radius and background. Do not add padding to a frame to show a band around its content, and do not give an inner surface its own border, ring or shadow.

`--sivir-modal-inset` is gone. Delete any class or style that sets it, and replace calculations that read it with the plain offset.

Space now belongs to the parts. `Modal.Header` and `Modal.Footer` carry the dialog's own padding, and `Card.Footer` in the inset variant lines up with the card content. If you placed your own header or footer beside a surface inside `.sivir-modal-frame`, give it padding, because the frame no longer supplies any.

A `CodeBlock.Header` that holds only `CodeBlock.Actions` floats over the top right of the code. With a `CodeBlock.List` or other content it is a tinted row with a rule below it.

Remove `chrome.menuPaneling` and `chrome.surfacePaneling` from themes. They are typed as deprecated and ignored. `menuPanelingOffCss()` and `surfacePanelingOffCss()` are deleted; theme CSS no longer restyles these surfaces, so there is nothing to replace them with.

# Composer structure

`Composer.Root` is now a layout column with no surface of its own. The border, radius and background moved to `Composer.Card`. Old markup that puts `Composer.Input` and `Composer.Toolbar` directly in Root still type-checks but renders with no box, so wrap those two parts, and `Attachment.List` if you use it, in `Composer.Card`.

Children of Root go in this order: `Composer.Shelf`, `Composer.Menu`, `Composer.Card`, `Composer.Footer`. Only Card is required. `Composer.Menu` must sit directly before Card, because it positions itself against it and takes no space of its own.

Move settings such as the model, branch and permission mode out of the toolbar and into `Composer.Footer`. Use `variant="ghost"` on every trigger there and do not set a height, padding, radius or text colour, because Footer styles them all the same. The toolbar keeps only what acts on the message: attach or add context on the left, and dictation and Submit on the right.

`Composer.Toolbar` lost `variant`. Delete `variant="inset"`.

Show queued messages with `Composer.Shelf`, `Composer.ShelfHeader` and `Composer.ShelfItem`. Put row controls in the `actions` snippet of ShelfItem. Render Shelf only when it has rows. Composer does not keep a queue; your `onSubmit` receives the text while `generating` is true, and you store it.

`Composer.Menu` opens when `trigger` starts a word at the caret. Use one Menu per trigger. `Composer.MenuItem` inserts the trigger plus its `value`. Set `insert={false}` for commands that should run instead, and handle them in `onSelect`. For remote results set `filter={false}` and load from `onQueryChange`.

The `mentions` prop on `Composer.Input` only highlights text. The value stays a plain string such as `Fix @cart.ts`, so read mentions from the submitted text. Do not build a contenteditable or overlay your own chips. An `icon` covers the first character, so give one only to wide triggers such as `@`.

# Tool structure

A run is now a strip of tiles instead of a collapsible list. `Tool.Root` contains one `Tool.Strip`, followed by any `Tool.Detail` parts. Inside Strip go `Tool.Call`, then `Tool.Actions` when a call needs approval, then `Tool.Time`.

Delete `Tool.Trigger` and `Tool.Content`. There is no summary line to write any more, and nothing collapses the whole run. Replace `open` on Root with `value`, which names the one selected call, or leave it out to start with nothing selected.

A `complete` call is only an icon until it is hovered or selected, so give every call an `icon` snippet that says what kind of step it is. Without one, finished calls are identical dots. `running`, `approval` and `error` calls always show their `action` and `target`. Write `action` in the matching tense, such as Reading while it runs and Read afterwards.

Children of `Tool.Call` are now a short result beside the target, such as `+5 −1`. Old markup that nests `Tool.Input` or `Tool.Output` in a call still type-checks but squeezes them into the tile. Move them into `<Tool.Detail value="x">` next to the strip and set the same `value` on the call. A FileDiff inside Detail loses its own border.

Group repeated steps yourself: render one call with `count={3}` and list the targets in `target`. Tool does not merge calls.

Do not use Tool for steps whose notes must stay visible. Use `Reasoning.Steps` for that.
