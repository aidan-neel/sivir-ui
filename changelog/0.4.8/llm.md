# Flat surfaces

Every Sivir container is now one surface with one hairline border. Before 0.4.8 the base look drew an inset frame: an outer border, a tinted 2px or 4px gap, and an inner surface with its own edge. That look is removed from every theme and cannot be turned back on.

`.sivir-card-frame`, `.sivir-modal-frame` and `.sivir-inset-frame` still exist. They draw the border, the radius and the `--color-card` background, with no padding or gap. `.sivir-card-surface` and `.sivir-inset-surface` only match the inner radius and background. Do not add padding to a frame to show a band around its content, and do not give an inner surface its own border, ring or shadow.

`--sivir-modal-inset` is gone. Delete any class or style that sets it, and replace calculations that read it with the plain offset.

Space now belongs to the parts. `Modal.Header` and `Modal.Footer` carry the dialog's own padding, and `Card.Footer` in the inset variant lines up with the card content. If you placed your own header or footer beside a surface inside `.sivir-modal-frame`, give it padding, because the frame no longer supplies any.

A `CodeBlock.Header` that holds only `CodeBlock.Actions` floats over the top right of the code. With a `CodeBlock.List` or other content it is a tinted row with a rule below it.

Remove `chrome.menuPaneling` and `chrome.surfacePaneling` from themes. They are typed as deprecated and ignored. `menuPanelingOffCss()` and `surfacePanelingOffCss()` are deleted; theme CSS no longer restyles these surfaces, so there is nothing to replace them with.

# Blocks

A block is a screen or section that ships through the CLI only. `sivir add login` copies the source to `blocks/login` inside the Sivir directory (`$lib/sivir/blocks/login` by default) and installs the components it uses. Do not import `@sivir-ui/svelte/blocks/login`: the package has no such export. `sivir add '*'` still means every component, so name each block you want. In `registry.json`, every entry now has a `kind` of `component` or `block`.

`Login` renders the whole page, including its own `<main>`, so make it the only content of its route and keep it out of an app shell. It takes a `brand` snippet, `signUpHref`, `forgotPasswordHref`, `onSignIn({ email, password })`, and `onProviderSignIn('google' | 'github')`. Both handlers return a `LoginResult`: `{ ok: true }` once the user is signed in or on the way to the provider, or `{ ok: false, message }` with text written for the user. The page stays locked after `ok: true`, so navigate from the handler. Do not add your own validation, spinner, or focus handling around it.

To drop a method, render `LoginForm` or `LoginProviders` alone, or edit the copied `login.svelte`. When you compose both yourself, bind the same `pending` value to each so one sign-in locks the other. Keep the Google logo in its original colors, as Google's branding rules require.

`Thread` and `Agent` are sections, not pages. Render one per turn inside your own scroll area or `Conversation`, and drive them with data. Do not add spinners, timers, typing effects, or fake delays around them.

`Thread` takes `question`, `steps`, `answer`, and `status`. A step is `{ id, kind: 'search', query, sources, status }` or `{ id, kind: 'thought', title, text, status }`, where a step's `status` is `active` or `complete`. `answer` is an array of paragraphs, each an array of `{ text, sources? }`; `sources` renders as one citation after that text. Append raw deltas to the last part while `status` is `answering`. `status` moves from `thinking` to `answering` to `complete`, or to `error`.

`Agent` takes `request`, `thought`, `calls`, `answer`, `changedFiles`, and `status`. A call is `{ id, kind, target, status, diff?, lang?, output? }`, where `kind` is `search`, `read`, `edit`, or `run`, and `status` is `running`, `complete`, or `error`. `answer` is an array of paragraph strings. `status` moves from `thinking` to `working` to `answering` to `complete`, or to `error`. The run's live label and summary come from `calls`; do not pass your own.

Both keep state you mutate, so hold a turn in `$state`. For `onRetry`, empty the turn's arrays before setting `status` back to `thinking`. For history, mount with `status: 'complete'`: the text appears at once, and `duration` (`thoughtDuration` on `Agent`) restores the thinking time. Text is plain, so render Markdown by editing the copied `thread-text.svelte` or `agent-text.svelte`.
