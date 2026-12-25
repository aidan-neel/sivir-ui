# Sivir Component Selection

Use this guide to narrow candidates, then read each candidate's current Markdown page from `https://sivir.dev/llms.txt` before writing code.

## Choose by Job

| User need | Start with | Notes |
| --- | --- | --- |
| Trigger an action or navigate | Button | Pass `href` to render an `<a>`; omit it for a `<button>`. Icon-only buttons (`size="icon"`) need an `aria-label`. |
| Toggle one setting | Switch, Checkbox, or Toggle | Switch for an on/off setting that applies immediately, Checkbox for a form option, Toggle for a pressed tool or display mode. |
| Choose one visible option | Radio Group | Use when the reader benefits from seeing every choice in a small set. |
| Choose from a compact list | Select | Use for a bounded single-select list that does not need search. |
| Search and choose an option | Combobox | Use for larger or searchable option sets. |
| Choose an AI model | Model Selector | Pass `models` with a `provider`, `facts`, and `efforts`. Put it in `Composer.Footer` with a `ghost` trigger. Use Select for two or three models with nothing to compare. |
| Run or discover commands | Command | Use for an application command palette, not form selection. |
| Show contextual actions | Dropdown Menu or Context Menu | Dropdown Menu has an explicit trigger. Context Menu opens on right-click, long-press, or Shift+F10; most users never find it, so expose the same actions elsewhere. |
| Collect short or long text | Input or Textarea | Use the `label` and `description` props instead of a separate Label. |
| Enter several values | Tag Input | Turns typed or pasted values into removable tags. |
| Pick a number in a range | Slider | Has a bindable `value` with `min`, `max`, and `step`. |
| Confirm a consequential action | Alert Dialog | Use Modal for general tasks. Reserve Alert Dialog for decisions that must interrupt and need explicit confirmation. |
| Complete a focused task in place | Modal | Use Sheet when keeping more of the page visible matters. |
| Show anchored supplemental UI | Popover, Hover Card, or Tooltip | Popover is interactive. Hover Card previews information and must not hold essential actions. Tooltip labels a control in a short phrase. |
| Communicate persistent inline state | Alert | Keep it next to the content or action it qualifies. |
| Confirm a transient action | Toast | Do not use a toast for errors or decisions that require immediate action. |
| Show determinate work | Progress or Task Steps | Progress shows how much is done. Task Steps names ordered stages and the current or failed one. |
| Show a bounded quantity | Gauge | A compact meter for values such as context remaining, usage limits, or storage. |
| Show a trend, comparison, or part-to-whole | Chart | Compose `Chart.Root` with `Chart.Canvas`, marks (`Chart.Line`, `Chart.Area`, `Chart.Bar`, `Chart.Pie`), and chrome (`Chart.Header`, `Chart.Title`, `Chart.Value`, `Chart.Legend`, `Chart.Tooltip`). Use `number[]` data for sparklines, row-shaped data for pie slices, and a separate `Chart.Canvas` for each value scale instead of dual axes. |
| Show indeterminate work | Spinner, Skeleton, or Progress | Spinner marks compact activity, Skeleton reserves the shape of incoming content, and Progress also has an indeterminate bar. |
| Organize related content | Card | Use only when a surface communicates a real grouping or interactive object better than spacing. `Card.Root` `variant` is `default`, `panel`, or `inset`. |
| Reveal optional detail | Collapsible, Accordion, or Show More | Collapsible controls one region, Accordion manages peer sections, and Show More clamps long prose. |
| Navigate peers or hierarchy | Tabs, Breadcrumb, Pagination, or Fullscreen Nav | Match the information model. Do not use Tabs as a layout switch when links or other controls fit better. |

## Compose AI Interfaces

Each part below owns its own state. Compose them; do not fold them into one message component.

| Concern | Component | Role |
| --- | --- | --- |
| Scrollable transcript | Conversation | `follow` keeps the view pinned to the latest message. `Conversation.Empty` covers the empty state and can hold a Composer in `action`. Next to Content, `Conversation.ScrollButton` jumps back to the latest message and `Conversation.Rail` jumps between prompts. |
| Speaker and response state | Message | `from` is `user`, `assistant`, or `system`; `status` is `idle`, `streaming`, or `error`. End every reply with `Message.Signature`, which holds the name, avatar, timestamp and `Message.Actions`, and shows the current step while streaming. `Message.Editor` edits a sent message in place. |
| Rich answer content | Markdown or Code Block | Render model output and code with these instead of styling prose per message. |
| Generated text arrival | Response Stream | Reveals a string or an `AsyncIterable<string>` (`textStream`) at a set `speed`. Set `streaming` when the string is a growing snapshot. Render text directly when the reveal would only delay reading. |
| Model trace | Reasoning | One line that shows the current thought while `streaming`, then how long it took. Pass each thought as `status` on `Reasoning.Trigger`. It stays closed unless you pass `open`. Set `stopped` on Root when thinking was cut short. `name` and `avatar` say who is thinking; leave them out in a message that has a `Message.Signature`. Lay out the trace with `Reasoning.Steps` and `Reasoning.Step`. |
| Sources and citations | Source | Wrap `Source.Root` around the claim: `Source.Claim` for the supported words, then a `Source.Icon` for each page. `Source.Content` opens a card with one `Source.Item` per page, holding a title and exact passages in `Source.Quote`. Add `Source.Pager` when there are several. Without a Claim it is a link with an icon and a `Source.Label`, for listing pages that were read. |
| Agent operations | Tool | Shows a run of calls as one strip of tiles. Put `Tool.Call` parts in `Tool.Strip`, each with an `action`, a `target`, an `icon` snippet, and a `state` of `running`, `approval`, `complete`, or `error`. Give a call a `value` and add a `Tool.Detail` with the same value for its `Tool.Input`, `Tool.Output`, or `FileDiff`. Approval buttons go in `Tool.Actions`, and `Tool.Time` shows the elapsed time. |
| Code changes | File Diff | Shows one file's unified diff with its path, addition and deletion counts, and line numbers. |
| User prompt | Composer | `Composer.Root` takes a bindable `value` and a required `onSubmit`. While `generating` is true, `Composer.Submit` becomes stop when the input is empty and queue when it has text; `onStop` handles stop. Put `Composer.Input` and `Composer.Toolbar` inside `Composer.Card`. Before the card, `Composer.Shelf` lists queued messages and `Composer.Menu` suggests files or skills after a `trigger`; after it, `Composer.Footer` holds model, branch, and permission settings. |
| Agent clarification | Question | Takes the composer's place while the agent waits. `type` is `single`, `multiple`, or `text`. Requires `onSubmit`; `onCancel` handles skipping. `Question.Other` adds a typed answer, `Question.Progress` counts several questions, and `Question.Answers` shows the result in the user message that follows. |
| Ordered execution | Task Steps | Takes `steps` and a `current` index; `failed` marks the current step as failed. |
| Files and artifacts | Attachment | Shows files as tiles with their real content, and status `ready`, `uploading`, `complete`, or `error`. `variant="tuck"` slides them behind the composer. `onRetry` adds a retry button. For a sent message, pass `files` to `Attachment.List`. |

A common coding-agent composition is:

```text
Conversation.Root
├── Conversation.Content
│   ├── Message.Root from="user"
│   │   └── Message.Content
│   └── Message.Root from="assistant"
│       ├── Message.Content
│       │   └── Reasoning / Tool / Markdown / CodeBlock / FileDiff
│       └── Message.Actions
└── Conversation.ScrollButton

Question.Root or Composer.Root
```

When the agent cannot continue without structured input, render `Question` in place of the composer and keep the unsent composer draft. Keep `Tool` and `Reasoning` lower emphasis than the answer. Put response actions such as copy, retry, or feedback in `Message.Actions`.

## Resolve Common Ambiguities

| Choice | Decision |
| --- | --- |
| Combobox vs Command | Combobox produces a field value; Command invokes application actions. |
| Accordion vs Tabs | Accordion reveals sections in one reading flow; Tabs switch among peer views. |
| Modal vs Sheet | Modal concentrates attention; Sheet keeps the page in view beside it. |

Choose by semantics, state ownership, keyboard behavior, and content structure, not visual resemblance.
