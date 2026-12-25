# Flat surfaces

Every Sivir container is now one surface with one hairline border. Before 0.4.8 the base look drew an inset frame: an outer border, a tinted 2px or 4px gap, and an inner surface with its own edge. That look is removed from every theme and cannot be turned back on.

`.sivir-card-frame`, `.sivir-modal-frame` and `.sivir-inset-frame` still exist. They draw the border, the radius and the `--color-card` background, with no padding or gap. `.sivir-card-surface` and `.sivir-inset-surface` only match the inner radius and background. Do not add padding to a frame to show a band around its content, and do not give an inner surface its own border, ring or shadow.

`--sivir-modal-inset` is gone. Delete any class or style that sets it, and replace calculations that read it with the plain offset.

Space now belongs to the parts. `Modal.Header` and `Modal.Footer` carry the dialog's own padding, and `Card.Footer` in the inset variant lines up with the card content. If you placed your own header or footer beside a surface inside `.sivir-modal-frame`, give it padding, because the frame no longer supplies any.

A `CodeBlock.Header` that holds only `CodeBlock.Actions` floats over the top right of the code. With a `CodeBlock.List` or other content it is a tinted row with a rule below it.

Remove `chrome.menuPaneling` and `chrome.surfacePaneling` from themes. They are typed as deprecated and ignored. `menuPanelingOffCss()` and `surfacePanelingOffCss()` are deleted; theme CSS no longer restyles these surfaces, so there is nothing to replace them with.
