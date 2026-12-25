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

`Composer.Voice` goes in Card, directly after Toolbar, and stays mounted. It hides Toolbar by itself while `status` is not `idle`, so do not wrap either in a condition. It does not touch the microphone. You drive `status` through `starting`, `listening`, `finishing` and back to `idle`, pass `level` from 0 to 1, append settled words to the bound `value`, and pass unsettled words as `interim`. Never write `interim` into `value`, or it appears twice. On `onCancel`, restore the text you saved when dictation started. `status="error"` shows `error`, and a Try again button when `onRetry` is set.

`Composer.Context` goes in Footer, last. Give it token counts in `segments` and the model's `limit`; it adds them up and formats them. Keep `limit` in step with the selected model. `variant="edge"` draws on the bottom border of `Composer.Card`, so it needs both Card and Footer. Children replace the ring's trigger and card, or the edge's details. Set `compacting` while your `onCompact` runs, then pass the smaller segments.

# Tool structure

A run is now a strip of tiles instead of a collapsible list. `Tool.Root` contains one `Tool.Strip`, followed by any `Tool.Detail` parts. Inside Strip go `Tool.Call`, then `Tool.Actions` when a call needs approval, then `Tool.Time`.

Delete `Tool.Trigger` and `Tool.Content`. There is no summary line to write any more, and nothing collapses the whole run. Replace `open` on Root with `value`, which names the one selected call, or leave it out to start with nothing selected.

A `complete` call is only an icon until it is hovered or selected, so give every call an `icon` snippet that says what kind of step it is. Without one, finished calls are identical dots. `running`, `approval` and `error` calls always show their `action` and `target`. Write `action` in the matching tense, such as Reading while it runs and Read afterwards.

Children of `Tool.Call` are now a short result beside the target, such as `+5 −1`. Old markup that nests `Tool.Input` or `Tool.Output` in a call still type-checks but squeezes them into the tile. Move them into `<Tool.Detail value="x">` next to the strip and set the same `value` on the call. A FileDiff inside Detail loses its own border.

Group repeated steps yourself: render one call with `count={3}` and list the targets in `target`. Tool does not merge calls.

Do not use Tool for steps whose notes must stay visible. Use `Reasoning.Steps` for that.

# Model Selector

Use `ModelSelector` instead of a `Select` wherever the options are AI models. `ModelSelector.Root` takes `models` and renders the trigger, list and detail card by itself. Each model needs `value`, `name` and `provider`. Do not group or sort the models yourself: the list groups them by `provider` in the order given, and moves `favorites` to the top.

Put effort levels on each model as `efforts`, ordered from lowest to highest, and bind one shared `effort`. Do not add a separate effort Select beside it. When someone picks a model without the current level, `effort` changes to that model's middle level, so read `effort` after `value` changes. Models with fewer than two levels show no effort slider. For a model without `efforts`, `effort` keeps its last value, so do not send it with the request.

`favorites` is an array of model values. The component does not store it. Save it in `onFavoritesChange` and pass it back.

Inside `Composer.Footer`, set `placement="top-end"` on Root and `variant="ghost"` on `ModelSelector.Trigger`. When you compose `Content` yourself, keep `Search` in the panel, because it holds focus and handles the arrow keys. `Providers`, `Detail` and everything inside Detail can be left out. Custom rows go in the `children` snippet of `ModelSelector.Item`, inside the `groups` that `ModelSelector.List` passes you.

# Conversation and Message

A reply is now signed at its end, not its start. Move `name`, `timestamp` and `avatar` from `Message.Root` to `<Message.Signature>`, placed after `Message.Content`. Put `Message.Actions` inside the signature for replies. For user messages keep `Message.Actions` directly in Root.

Add a signature to every assistant message. Do not work out which one is last: earlier replies hide the name and keep the actions by themselves, as long as the `Message.Root` elements are siblings. If you wrap each message in its own element, pass `latest` instead.

While `status="streaming"` the signature replaces the name with "Writing". Pass `status` on Signature for a real step such as "Reading cart.ts", and it rolls to each new text. Render the signature even before there is any content, so do not add a separate typing indicator. After `status="error"` it says "Stopped early". Put a Continue button in its `action` snippet. Without a Signature an error has no visible label.

To edit a user message, render `Message.Editor` in place of `Message.Content`, with a copy of the text bound to `value`. Update the message in `onSubmit`, not while typing.

Put `Conversation.Rail` and `Conversation.ScrollButton` next to `Conversation.Content` inside Root, never inside Content. The rail reads the user messages from the page, so it takes no data. It needs `Message.Root from="user"`, and shows from two prompts on screens wider than `sm`. Give ScrollButton a `reply` snippet with the agent's avatar and "Ada replied". Its `label` is now visible text, so keep it short.

`Conversation.Empty` takes a Composer in `action`. Wrap it in an element with the width you want. Set your own `title`.

# Attachment

Files are square tiles that show their content. Do not add an icon, a size, or a status badge beside them. `Attachment.Item` handles all of its states: pass `status`, `progress` and `onRetry`, and leave the default parts in place. Without `onRetry` a failed file shows its error but no button.

There is no drop overlay any more. `Attachment.List` adds a tile while files are dragged over `Attachment.Root`, so render the List even when `files` is empty. For a full drop zone, style your own element from `data-state="dragging"` and `data-invalid` on Root.

`variant` decides where the List goes. With `tiles`, the default, put it inside `Composer.Card` before `Composer.Input`. With `tuck`, put it directly before `Composer.Card`, not inside, because the cards slide behind the card's top edge. The same applies in a message: the List goes directly before `Message.Content`.

For a sent message, pass `files` to `Attachment.List`. It needs no Root, and nothing can be removed. If you only have a URL, fetch it into a `File` first, because the preview reads the file itself.

# Question

Render a question where the composer was, not in the transcript. Keep `Composer.Root` mounted, leave out `Composer.Card` while asking, and place `Question.Root` directly before `Composer.Root` so `Composer.Footer` stays put. Both are forms, so never nest one in the other. Keep the draft in your own state and it returns with the card.

Delete `variant` from `Question.Root`. Do not wrap the question in a Card.

`Question.Cancel` means skip. Escape presses it, so do not use it for Back. Use `<Button variant="quiet" size="sm">` for Back, between Cancel and Submit.

For several questions use one Root. Change `step` on `Question.Content`, bind `value` to the current answer, such as `answers[step]`, and set `type` for each step. Put `<Question.Progress value={step + 1} max={3} />` directly in Root, before `Question.Content`, so it stays still while the steps change. Going back shows the earlier answer again.

`Question.Other` goes last inside `Question.Options`. Its text arrives in the same `value` as the options: the string itself for `single`, or one more entry for `multiple`. Check whether the answer matches one of your option values to tell them apart. Do not add an option called Other.

A failed submission shows `errorMessage` above the buttons by itself. Place `Question.Error` only to move it.

After the answer, remove the question and add a user message with `<Question.Answers items={…} />` in `Message.Content`. Pass labels people can read, not option values.

# Reasoning

The trigger is the thinking indicator now. Update `status` with a short sentence for each new thought, such as "Reading how the two carts are merged", and it rolls into place. Do not add a spinner, shimmer, `Reasoning.Orb` or typing dots beside it.

`streaming` no longer opens the content. If people should follow the trace live, pass `open` yourself. Code that relied on it opening still type-checks but starts closed.

Show the agent's name once. For a standalone trace, pass `name` and `avatar` to `Reasoning.Trigger`. In a message, `Message.Signature` already has both, so leave them out. While the model thinks, render only the signature and pass the thought as its `status`. Once the answer starts, render a nameless Reasoning above the text with `streaming={false}` and the `duration`. If the trace is open while it runs, do the reverse: render the nameless Reasoning first, and add the signature when the answer starts.

When someone stops the model, set `streaming={false}` and `stopped` together. Put a Try again button in the `action` snippet, which shows only after streaming ends. Do not write "Stopped" in `summary`, because that replaces the elapsed time.

# Source

`Source.Root` now goes around the claim, not after it. Split the answer so that `Source.Claim` holds only the words the page supports, then the full stop, then one `Source.Icon` per page, all inside Root. Do not put `Source.Label` in Root next to a claim: the site name belongs in the card. An old citation with an icon and a label still type-checks, but shows as a plain link in the middle of the sentence.

In `Source.Content`, give each page a `Source.Item` with an icon, a label, a title, and the passages in `Source.Quote`. A quote must be the page's exact words. If your search backend returns only a summary, use `Source.Description`, never a Quote.

For several pages, add `<Source.Pager />` as the first child of Content. It shows one item at a time, and Root links to the page on show. It renders nothing for a single page, so it is safe to always include. Without it, all items are listed.

While an answer streams, put the streaming text inside `Source.Claim` and add the icons and Content when that text is complete.

Outside prose, such as in a `Reasoning.Step`, use Root with an Icon and a Label and no Claim. Space a row of them with `gap-x-4`, because they have no background.

Delete `Source.Count`, `count` and `fallback`.

# Blocks

A block is a screen or section that ships through the CLI only. `sivir add login` copies the source to `blocks/login` inside the Sivir directory (`$lib/sivir/blocks/login` by default) and installs the components it uses. Do not import `@sivir-ui/svelte/blocks/login`: the package has no such export. `sivir add '*'` still means every component, so name each block you want. In `registry.json`, every entry now has a `kind` of `component` or `block`.

`Login` renders the whole page, including its own `<main>`, so make it the only content of its route and keep it out of an app shell. It takes a `brand` snippet, `signUpHref`, `forgotPasswordHref`, `onSignIn({ email, password })`, and `onProviderSignIn('google' | 'github')`. Both handlers return a `LoginResult`: `{ ok: true }` once the user is signed in or on the way to the provider, or `{ ok: false, message }` with text written for the user. The page stays locked after `ok: true`, so navigate from the handler. Do not add your own validation, spinner, or focus handling around it.

To drop a method, render `LoginForm` or `LoginProviders` alone, or edit the copied `login.svelte`. When you compose both yourself, bind the same `pending` value to each so one sign-in locks the other. Keep the Google logo in its original colors, as Google's branding rules require.

`Thread` and `Agent` are sections, not pages. Render one per turn inside your own scroll area or `Conversation`, and drive them with data. Both need a `name`, take an `avatar` snippet, and sign the reply themselves, so do not add a `Message.Signature`, spinners, timers, typing effects, or fake delays around them. Pass `latest={false}` on every turn except the last.

`Thread` takes `question`, `steps`, `answer`, and `status`. A step is `{ id, kind: 'search', query, sources, status }` or `{ id, kind: 'thought', title, text, status }`, where a step's `status` is `active` or `complete`. `answer` is an array of paragraphs, each an array of `{ text, sources? }`. A part with `sources` is underlined as a claim, so give it only the words those pages support, full stop included, and put the rest in parts of their own. Set `sources` when you add the part; adding them halfway through its text starts the reveal again. A source is `{ href, domain, title, icon?, quotes?, description? }`: `quotes` holds the page's exact words, `description` your summary. Append raw deltas to the last part while `status` is `answering`. `status` moves from `thinking` to `answering` to `complete`, or to `error`.

`Agent` takes `request`, `thought`, `calls`, `answer`, `changedFiles`, and `status`. A call is `{ id, kind, target, status, diff?, lang?, output? }`, where `kind` is `search`, `read`, `edit`, or `run`, and `status` is `running`, `complete`, or `error`. The verb and icon come from `kind`; do not pass your own. While the run works, the newest diff or failed output opens by itself until the reader selects a call. `answer` is an array of paragraph strings. `status` moves from `thinking` to `working` to `answering` to `complete`, or to `error`.

After an error the signature says "Stopped early" and holds the Try again button. Set `errorMessage` only when you can say why.

Both keep state you mutate, so hold a turn in `$state`. For `onRetry`, empty the turn's arrays before setting `status` back to `thinking`. For history, mount with `status: 'complete'`: the text appears at once, and `duration` (`thoughtDuration` on `Agent`) restores the thinking time. Text is plain, so render Markdown by editing the copied `thread-text.svelte` or `agent-text.svelte`.
