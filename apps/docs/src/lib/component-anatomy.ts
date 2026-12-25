import type { components } from './components';

export type ComponentSlug = (typeof components)[number];

export type ComponentPart = {
    name: string;
    description: string;
};

export const componentAnatomy = {
    accordion: [
        { name: 'Accordion.Root', description: 'Groups collapsible sections.' },
        { name: 'Accordion.Item', description: 'Defines a collapsible section.' },
        { name: 'Accordion.Trigger', description: 'Toggles its item.' },
        { name: 'Accordion.Content', description: "Contains an item's collapsible content." }
    ],
    alert: [
        { name: 'Alert.Root', description: 'Provides the alert container.' },
        { name: 'Alert.Title', description: 'Renders the alert heading.' },
        { name: 'Alert.Description', description: 'Renders the alert details.' }
    ],
    'alert-dialog': [
        { name: 'AlertDialog.Root', description: 'Controls alert dialog state.' },
        { name: 'AlertDialog.Trigger', description: 'Opens the alert dialog.' },
        { name: 'AlertDialog.Content', description: 'Renders the dialog surface.' },
        { name: 'AlertDialog.Header', description: 'Groups dialog heading content.' },
        { name: 'AlertDialog.Title', description: 'Renders the dialog title.' },
        { name: 'AlertDialog.Description', description: 'Renders the dialog description.' },
        { name: 'AlertDialog.Exit', description: 'Closes the dialog without confirming.' },
        { name: 'AlertDialog.Footer', description: 'Groups dialog actions.' },
        { name: 'AlertDialog.Confirm', description: 'Confirms and closes the dialog.' }
    ],
    attachment: [
        {
            name: 'Attachment.Root',
            description: 'Manages selected files and accepts drops and pastes.'
        },
        { name: 'Attachment.Trigger', description: 'Opens the file picker.' },
        { name: 'Attachment.List', description: 'Lists selected files.' },
        { name: 'Attachment.Item', description: 'Holds one file and its upload state.' },
        {
            name: 'Attachment.Preview',
            description: 'Shows the image, the first lines, or a file icon.'
        },
        { name: 'Attachment.Name', description: 'Shows the file name.' },
        { name: 'Attachment.Status', description: 'Shows progress or what went wrong.' },
        { name: 'Attachment.Retry', description: 'Starts a failed upload again.' },
        { name: 'Attachment.Remove', description: 'Removes the file.' },
        { name: 'Attachment.Drop', description: 'Marks where dragged files will land.' }
    ],
    avatar: [
        { name: 'Avatar.Root', description: 'Sets the size and shape.' },
        { name: 'Avatar.Image', description: 'Renders the image and reports when it loads.' },
        {
            name: 'Avatar.Fallback',
            description: 'Shows until the image loads, or stays if it fails.'
        }
    ],
    badge: [{ name: 'Badge', description: 'Renders a short label, or a link when given href.' }],
    breadcrumb: [
        { name: 'Breadcrumb.Root', description: 'Lays out items and separators in a row.' },
        {
            name: 'Breadcrumb.Item',
            description: 'Renders a link, styled as current when it matches the path.'
        },
        {
            name: 'Breadcrumb.Separator',
            description: 'Renders a chevron, or your own separator content.'
        }
    ],
    button: [{ name: 'Button', description: 'Triggers an action or navigation.' }],
    card: [
        { name: 'Card.Root', description: 'Renders the surface and sets its variant.' },
        { name: 'Card.Header', description: 'Groups the title and description.' },
        { name: 'Card.Title', description: 'Renders the card heading.' },
        { name: 'Card.Description', description: 'Renders muted text under the title.' },
        { name: 'Card.Content', description: 'Renders the card body.' },
        {
            name: 'Card.Footer',
            description:
                'Aligns actions to the end; in the inset variant, renders below the surface.'
        }
    ],
    chart: [
        {
            name: 'Chart.Root',
            description: 'Sets data, series, formatting, and inspection state for the chart.'
        },
        {
            name: 'Chart.Header',
            description: 'Groups the title, value, and legend above the plot.'
        },
        { name: 'Chart.Title', description: 'Renders the visible heading for the chart.' },
        {
            name: 'Chart.Value',
            description: 'Summarizes or shows the inspected value for a series.'
        },
        { name: 'Chart.Legend', description: 'Lists series keys and toggles their visibility.' },
        { name: 'Chart.LegendItem', description: 'Renders one series entry with its key.' },
        { name: 'Chart.Key', description: 'Draws the color swatch for a series.' },
        { name: 'Chart.Canvas', description: 'Holds the plot area shared by marks and overlays.' },
        { name: 'Chart.Grid', description: 'Draws lines aligned with the value axis ticks.' },
        { name: 'Chart.XAxis', description: 'Renders labels along the data axis.' },
        { name: 'Chart.YAxis', description: 'Renders labels along the value axis.' },
        {
            name: 'Chart.ReferenceLine',
            description: 'Draws a guide at one coordinate with an optional label.'
        },
        { name: 'Chart.Area', description: 'Fills regions between a series and its baseline.' },
        { name: 'Chart.Line', description: 'Draws strokes for the chosen series.' },
        { name: 'Chart.Bar', description: 'Draws bars for the chosen series.' },
        { name: 'Chart.Pie', description: 'Draws slices for one series, optionally as a donut.' },
        { name: 'Chart.Crosshair', description: 'Draws a guide through the inspected datum.' },
        { name: 'Chart.Marker', description: 'Draws point markers for line and area series.' },
        { name: 'Chart.Tooltip', description: 'Shows a floating readout for the inspected datum.' },
        { name: 'Chart.TooltipLabel', description: 'Renders the datum label inside a tooltip.' },
        { name: 'Chart.TooltipItem', description: 'Renders one series value inside a tooltip.' },
        { name: 'Chart.Empty', description: 'Shows the fallback content when there is no data.' },
        { name: 'Chart.Table', description: 'Renders the tabular fallback for the plot.' }
    ],
    checkbox: [{ name: 'Checkbox', description: 'Selects or clears a boolean value.' }],
    'code-block': [
        { name: 'CodeBlock.Root', description: 'Provides code block state and layout.' },
        { name: 'CodeBlock.Header', description: 'Renders the code block header.' },
        { name: 'CodeBlock.List', description: 'Groups code language tabs.' },
        { name: 'CodeBlock.Trigger', description: 'Selects a code language tab.' },
        { name: 'CodeBlock.Actions', description: 'Groups code block actions.' },
        { name: 'CodeBlock.Copy', description: 'Copies the active code snippet.' },
        { name: 'CodeBlock.Content', description: 'Renders a code snippet panel.' },
        { name: 'CodeBlock', description: 'Renders a high-level code block.' }
    ],
    collapsible: [
        { name: 'Collapsible.Root', description: 'Controls collapsible content state.' },
        { name: 'Collapsible.Trigger', description: 'Toggles the content.' },
        { name: 'Collapsible.Content', description: 'Contains collapsible content.' }
    ],
    'color-picker': [
        { name: 'ColorPicker.Root', description: 'Controls color picker state.' },
        { name: 'ColorPicker.Trigger', description: 'Opens the color picker.' },
        { name: 'ColorPicker.Content', description: 'Renders color selection controls.' }
    ],
    combobox: [
        { name: 'Combobox.Root', description: 'Holds the selected value and open state.' },
        {
            name: 'Combobox.Content',
            description: 'Renders the menu and, optionally, its search field.'
        },
        { name: 'Combobox.Trigger', description: 'Shows the selection and takes the search text.' },
        { name: 'Combobox.Results', description: 'Lists matching items.' },
        { name: 'Combobox.Item', description: 'Defines a selectable item.' },
        { name: 'Combobox.Label', description: 'Labels a group of items in the menu.' }
    ],
    command: [
        { name: 'Command.Root', description: 'Provides command menu state.' },
        { name: 'Command.Content', description: 'Contains command menu controls.' },
        { name: 'Command.Trigger', description: 'Opens the command menu.' },
        { name: 'Command.Separator', description: 'Separates command menu items.' },
        { name: 'Command.Results', description: 'Lists matching commands.' },
        { name: 'Command.Search', description: 'Filters command items.' },
        { name: 'Command.Item', description: 'Defines a command action.' },
        { name: 'Command.Group', description: 'Groups command items.' },
        {
            name: 'Command.Header',
            description: 'Renders a row above the search field.'
        },
        {
            name: 'Command.Footer',
            description: 'Renders a row below the results.'
        }
    ],
    'context-menu': [
        { name: 'ContextMenu.Root', description: 'Provides context menu state.' },
        { name: 'ContextMenu.Trigger', description: 'Wraps the area that opens the menu.' },
        { name: 'ContextMenu.Content', description: 'Renders the menu surface.' },
        { name: 'ContextMenu.Item', description: 'Renders a menu action.' },
        { name: 'ContextMenu.CheckboxItem', description: 'Renders a checkable menu item.' },
        { name: 'ContextMenu.Separator', description: 'Separates menu items.' },
        { name: 'ContextMenu.Sub', description: 'Provides submenu state.' },
        { name: 'ContextMenu.SubTrigger', description: 'Opens a submenu.' },
        { name: 'ContextMenu.SubContent', description: 'Renders a submenu surface.' }
    ],
    conversation: [
        { name: 'Conversation.Root', description: 'Follows new output until the user scrolls up.' },
        { name: 'Conversation.Content', description: 'Scrolls the list of messages.' },
        {
            name: 'Conversation.Empty',
            description: 'Shows a title and an action before any messages.'
        },
        { name: 'Conversation.Rail', description: 'Marks each prompt and jumps back to it.' },
        { name: 'Conversation.ScrollButton', description: 'Scrolls to the end of the chat.' }
    ],
    'copy-button': [{ name: 'CopyButton', description: 'Copies text to the clipboard.' }],
    'dropdown-menu': [
        { name: 'DropdownMenu.Root', description: 'Provides dropdown menu state and placement.' },
        { name: 'DropdownMenu.Trigger', description: 'Opens the dropdown menu.' },
        { name: 'DropdownMenu.Content', description: 'Renders the menu surface.' },
        { name: 'DropdownMenu.Label', description: 'Labels a menu section.' },
        { name: 'DropdownMenu.Item', description: 'Renders a menu action.' },
        { name: 'DropdownMenu.CheckboxItem', description: 'Renders a checkable menu item.' },
        { name: 'DropdownMenu.RadioGroup', description: 'Manages a single-selection group.' },
        { name: 'DropdownMenu.RadioItem', description: 'Renders a radio option.' },
        { name: 'DropdownMenu.Separator', description: 'Separates menu items.' },
        { name: 'DropdownMenu.Sub', description: 'Provides submenu state.' },
        { name: 'DropdownMenu.SubTrigger', description: 'Opens a submenu.' },
        { name: 'DropdownMenu.SubContent', description: 'Renders a submenu surface.' }
    ],
    'file-diff': [
        {
            name: 'FileDiff.Root',
            description: 'Holds the file, language, and counts; renders everything when given diff.'
        },
        {
            name: 'FileDiff.TopBar',
            description: 'Renders the file path and counts, or your own children.'
        },
        { name: 'FileDiff.Filename', description: 'Renders the file path.' },
        { name: 'FileDiff.PlusMinus', description: 'Renders the addition and deletion counts.' },
        { name: 'FileDiff.Content', description: 'Contains the scrollable diff rows.' },
        { name: 'FileDiff.Row', description: 'Renders one highlighted diff row.' },
        { name: 'FileDiff.LineNumber', description: 'Renders one gutter line number.' }
    ],
    'fullscreen-nav': [
        { name: 'FullscreenNav.Root', description: 'Controls fullscreen navigation state.' },
        { name: 'FullscreenNav.Trigger', description: 'Opens fullscreen navigation.' },
        { name: 'FullscreenNav.Content', description: 'Renders navigation content.' },
        { name: 'FullscreenNav.Close', description: 'Closes fullscreen navigation.' },
        { name: 'FullscreenNav.Group', description: 'Groups navigation links.' },
        { name: 'FullscreenNav.Link', description: 'Renders a navigation link.' }
    ],
    gauge: [
        { name: 'Gauge.Root', description: 'Sets the value, max, tone, and size of the meter.' },
        { name: 'Gauge.Track', description: 'Draws the full arc behind the reading.' },
        { name: 'Gauge.Indicator', description: 'Fills the arc up to the value.' },
        { name: 'Gauge.Value', description: 'Shows the reading in the center of the arc.' }
    ],
    'hover-card': [
        { name: 'HoverCard.Root', description: 'Controls hover card state.' },
        { name: 'HoverCard.Trigger', description: 'Opens the hover card.' },
        { name: 'HoverCard.Content', description: 'Renders hover card content.' },
        { name: 'HoverCard.Title', description: 'Renders the hover card title.' },
        { name: 'HoverCard.Description', description: 'Renders the hover card description.' }
    ],
    input: [{ name: 'Input', description: 'Accepts a single-line value.' }],
    label: [{ name: 'Label', description: 'Labels a form control.' }],
    markdown: [{ name: 'Markdown', description: 'Renders GitHub-flavored Markdown.' }],
    message: [
        { name: 'Message.Root', description: 'Aligns and styles one message by sender.' },
        {
            name: 'Message.Content',
            description: 'Holds the message text, as a bubble for the user.'
        },
        { name: 'Message.Signature', description: 'Ends the latest reply with who and when.' },
        { name: 'Message.Actions', description: 'Holds buttons such as copy, shown on hover.' },
        { name: 'Message.Editor', description: 'Edits a sent message in place.' },
        { name: 'Message.Icon', description: 'Holds the icon of a system note.' }
    ],
    'model-selector': [
        {
            name: 'ModelSelector.Root',
            description: 'Holds the models, the choice, and the effort.'
        },
        { name: 'ModelSelector.Trigger', description: 'Opens the picker.' },
        { name: 'ModelSelector.Value', description: 'Shows the chosen model and its effort.' },
        { name: 'ModelSelector.Content', description: 'Floats Panel and Detail side by side.' },
        { name: 'ModelSelector.Panel', description: 'The surface around the search and list.' },
        { name: 'ModelSelector.Search', description: 'Filters the list as you type.' },
        { name: 'ModelSelector.Providers', description: 'Narrows the list to one provider.' },
        { name: 'ModelSelector.List', description: 'Lists favorites, then models by provider.' },
        { name: 'ModelSelector.Group', description: 'Labels a set of models.' },
        { name: 'ModelSelector.Item', description: 'One model, with a check when chosen.' },
        { name: 'ModelSelector.Empty', description: 'Shows when no model matches.' },
        { name: 'ModelSelector.Detail', description: 'Describes the highlighted model.' },
        { name: 'ModelSelector.Title', description: 'Names the highlighted model.' },
        { name: 'ModelSelector.Facts', description: 'Lists its provider and facts.' },
        { name: 'ModelSelector.Effort', description: 'Sets how hard the model thinks.' },
        { name: 'ModelSelector.Favorite', description: 'Moves the model to the top of the list.' }
    ],
    modal: [
        { name: 'Modal.Root', description: 'Controls modal state.' },
        { name: 'Modal.Trigger', description: 'Opens the modal.' },
        { name: 'Modal.Content', description: 'Renders the modal surface.' },
        { name: 'Modal.Header', description: 'Groups modal heading content.' },
        { name: 'Modal.Title', description: 'Renders the modal title.' },
        { name: 'Modal.Description', description: 'Renders the modal description.' },
        { name: 'Modal.Body', description: 'Renders the modal body.' },
        { name: 'Modal.Footer', description: 'Groups modal actions.' },
        { name: 'Modal.Close', description: 'Closes the modal.' },
        { name: 'Modal.Confirm', description: 'Confirms and closes the modal.' }
    ],
    'navigation-menu': [
        { name: 'NavigationMenu.Root', description: 'Owns the open item and hover intent.' },
        { name: 'NavigationMenu.List', description: 'Lays out the top-level items in a row.' },
        { name: 'NavigationMenu.Item', description: 'Pairs a trigger with its panel.' },
        { name: 'NavigationMenu.Trigger', description: 'Opens the item panel on hover or click.' },
        {
            name: 'NavigationMenu.Content',
            description: 'Declares the panel shown in the viewport.'
        },
        {
            name: 'NavigationMenu.Viewport',
            description: 'Renders the open panel and morphs between panel sizes.'
        },
        { name: 'NavigationMenu.Link', description: 'Renders a top-level or panel link.' },
        { name: 'NavigationMenu.LinkTitle', description: 'Renders the title of a rich link.' },
        {
            name: 'NavigationMenu.LinkDescription',
            description: 'Renders the supporting line of a rich link.'
        }
    ],
    pagination: [{ name: 'Pagination', description: 'Navigates paginated content.' }],
    popover: [
        { name: 'Popover.Root', description: 'Controls popover state.' },
        { name: 'Popover.Trigger', description: 'Opens the popover.' },
        { name: 'Popover.Content', description: 'Renders the popover surface.' },
        { name: 'Popover.Title', description: 'Renders the popover title.' }
    ],
    progress: [{ name: 'Progress', description: 'Fills to value out of max, or loops.' }],
    composer: [
        { name: 'Composer.Root', description: 'Submits the prompt and tracks its status.' },
        {
            name: 'Composer.Shelf',
            description: 'Sits on top of the card, for queued messages or notices.'
        },
        { name: 'Composer.ShelfHeader', description: 'Labels a shelf or a menu.' },
        { name: 'Composer.ShelfItem', description: 'One row, with controls shown on hover.' },
        { name: 'Composer.Menu', description: 'Suggests items after a trigger such as @.' },
        { name: 'Composer.MenuItem', description: 'Adds its value to the prompt.' },
        { name: 'Composer.Card', description: 'The bordered surface around the input.' },
        { name: 'Composer.Input', description: 'Grows with the prompt and highlights mentions.' },
        { name: 'Composer.Toolbar', description: 'Holds the actions and submit button.' },
        {
            name: 'Composer.Actions',
            description: 'Holds controls such as attach or add context.'
        },
        { name: 'Composer.Submit', description: 'Sends, queues, or stops the prompt.' },
        { name: 'Composer.Voice', description: 'Replaces the toolbar during dictation.' },
        { name: 'Composer.VoiceCancel', description: 'Discards the dictation.' },
        { name: 'Composer.VoiceWave', description: 'Draws the microphone level over time.' },
        { name: 'Composer.VoiceTime', description: 'Shows how long it has listened.' },
        { name: 'Composer.VoiceFinish', description: 'Keeps the text, or tries again.' },
        {
            name: 'Composer.Footer',
            description: 'A quiet row under the card for settings such as the model.'
        },
        {
            name: 'Composer.Context',
            description: 'Shows how full the context window is, as a ring or along the card.'
        },
        { name: 'Composer.ContextTrigger', description: 'The ring that opens the breakdown.' },
        { name: 'Composer.ContextContent', description: 'The card with the breakdown.' },
        { name: 'Composer.ContextTotal', description: 'Shows the tokens used and the limit.' },
        { name: 'Composer.ContextBar', description: 'Splits the used tokens by segment.' },
        { name: 'Composer.ContextLegend', description: 'Lists each segment and its tokens.' },
        { name: 'Composer.ContextStatus', description: 'Says when the context compacts.' },
        { name: 'Composer.ContextCompact', description: 'Calls onCompact.' }
    ],
    question: [
        { name: 'Question.Root', description: 'Holds the answer and validates it on submit.' },
        {
            name: 'Question.Content',
            description: 'Groups the question and animates between steps.'
        },
        { name: 'Question.Title', description: 'Shows the question.' },
        { name: 'Question.Description', description: 'Adds context below the question.' },
        { name: 'Question.Options', description: 'Lists the answer choices.' },
        { name: 'Question.Option', description: 'One choice, with an optional hint beside it.' },
        {
            name: 'Question.Other',
            description: 'A row for an answer that is not in the list.'
        },
        { name: 'Question.Input', description: 'Collects a written answer.' },
        {
            name: 'Question.Progress',
            description: 'Marks the current question when there are several.'
        },
        {
            name: 'Question.Error',
            description: 'Says why the answer was not accepted. Actions adds it if you do not.'
        },
        {
            name: 'Question.Answers',
            description: 'Lists the answers in the user message. It needs no Root.'
        },
        { name: 'Question.Actions', description: 'Holds the cancel and submit buttons.' },
        { name: 'Question.Cancel', description: 'Calls onCancel. Escape presses it.' },
        { name: 'Question.Submit', description: 'Submits the answer.' }
    ],
    'radio-group': [
        { name: 'RadioGroup.Root', description: 'Manages a single selection.' },
        { name: 'RadioGroup.Item', description: 'Defines a radio option.' }
    ],
    reasoning: [
        {
            name: 'Reasoning.Root',
            description: 'Holds the open and streaming state and measures elapsed time.'
        },
        {
            name: 'Reasoning.Trigger',
            description:
                'Shows the name, the current thought, and the elapsed time, then the summary and an action.'
        },
        {
            name: 'Reasoning.Orb',
            description: 'A liquid orb for the trigger icon that waves while active.'
        },
        { name: 'Reasoning.Content', description: 'Holds the reasoning trace.' },
        { name: 'Reasoning.Steps', description: 'Lists the steps of the trace.' },
        {
            name: 'Reasoning.Step',
            description: 'Shows one step with its icon, title, and body on a connecting rail.'
        }
    ],
    'response-stream': [
        {
            name: 'ResponseStream',
            description:
                'Fades response text in word by word, with a soft bar before the first chunk.'
        }
    ],
    'reorder-list': [
        {
            name: 'ReorderList',
            description: 'Reorders controlled items with pointer or keyboard input.'
        }
    ],
    'scroll-area': [{ name: 'ScrollArea', description: 'Provides a scrollable content area.' }],
    'show-more': [
        { name: 'ShowMore', description: 'Clamps long content and expands it on demand.' }
    ],
    select: [
        { name: 'Select.Root', description: 'Provides select state.' },
        { name: 'Select.Trigger', description: 'Opens the select menu.' },
        { name: 'Select.Value', description: 'Displays the selected value.' },
        { name: 'Select.Label', description: 'Labels a select section.' },
        { name: 'Select.Item', description: 'Defines a selectable option.' },
        { name: 'Select.Content', description: 'Renders select options.' }
    ],
    sheet: [
        { name: 'Sheet.Root', description: 'Controls sheet state.' },
        { name: 'Sheet.Trigger', description: 'Opens the sheet.' },
        { name: 'Sheet.Content', description: 'Renders the sheet surface.' },
        {
            name: 'Sheet.Header',
            description: 'Groups the title and description, and renders a close button.'
        },
        { name: 'Sheet.Title', description: 'Renders the sheet title.' },
        { name: 'Sheet.Description', description: 'Renders the sheet description.' },
        { name: 'Sheet.Footer', description: 'Groups sheet actions.' },
        { name: 'Sheet.Close', description: 'Closes the sheet.' }
    ],
    sidebar: [
        { name: 'Sidebar.Root', description: 'Owns collapse and mobile drawer state.' },
        {
            name: 'Sidebar.Panel',
            description: 'Renders the navigation column, or a drawer on small screens.'
        },
        { name: 'Sidebar.Inset', description: 'Renders the main content area beside the panel.' },
        { name: 'Sidebar.Trigger', description: 'Collapses the panel or opens the drawer.' },
        { name: 'Sidebar.Header', description: 'Holds content pinned to the top of the panel.' },
        { name: 'Sidebar.Content', description: 'Scrolls the groups between header and footer.' },
        { name: 'Sidebar.Footer', description: 'Holds content pinned to the bottom of the panel.' },
        { name: 'Sidebar.Group', description: 'Groups related items, optionally collapsible.' },
        {
            name: 'Sidebar.GroupLabel',
            description: 'Labels a group and toggles it when collapsible.'
        },
        { name: 'Sidebar.GroupContent', description: 'Wraps the items of a group.' },
        { name: 'Sidebar.Menu', description: 'Lists items. Nested inside an item, it indents.' },
        {
            name: 'Sidebar.Item',
            description: 'Positions a row with its badge, action, and sub-menu.'
        },
        { name: 'Sidebar.ItemButton', description: 'Renders the row as a link or a button.' },
        { name: 'Sidebar.ItemLabel', description: 'Renders the truncating row label.' },
        { name: 'Sidebar.ItemBadge', description: 'Shows a trailing count.' },
        { name: 'Sidebar.ItemAction', description: 'Shows a secondary button on hover or focus.' }
    ],
    shortcut: [
        {
            name: 'Shortcut',
            description: 'Displays a keyboard shortcut and clicks its owner when pressed.'
        }
    ],
    skeleton: [
        { name: 'Skeleton', description: 'Displays a static loading placeholder.' },
        {
            name: 'SkeletonSwap',
            description: 'Shows a delayed placeholder in a fixed-height box until ready.'
        }
    ],
    slider: [
        { name: 'Slider.Root', description: 'Scrubs a labeled value by dragging the field.' },
        { name: 'Slider.Range', description: 'Fills the field up to the value.' },
        { name: 'Slider.Thumb', description: 'Marks the value edge and reacts to press.' },
        { name: 'Slider.Label', description: 'Names the value inside the field.' },
        { name: 'Slider.Value', description: 'Shows the formatted value.' },
        { name: 'Slider', description: 'Renders the default labeled slider.' }
    ],
    source: [
        { name: 'Source.Root', description: 'Links to the page and opens the card.' },
        { name: 'Source.Claim', description: 'Underlines the words the page supports.' },
        { name: 'Source.Icon', description: 'Shows the site icon, or a globe.' },
        { name: 'Source.Label', description: 'Shows the site name.' },
        { name: 'Source.Content', description: 'Holds the cited pages in a card.' },
        { name: 'Source.Pager', description: 'Steps through several pages, one at a time.' },
        { name: 'Source.Item', description: 'Links one cited page.' },
        { name: 'Source.Title', description: 'Shows the page title.' },
        { name: 'Source.Quote', description: 'Highlights a passage from the page.' },
        { name: 'Source.Description', description: 'Shows a two-line summary of the page.' }
    ],
    spinner: [{ name: 'Spinner', description: 'Spins while loading and resolves to a checkmark.' }],
    switch: [{ name: 'Switch', description: 'Toggles a boolean value.' }],
    'task-steps': [
        { name: 'TaskSteps', description: 'Lists steps as pending, running, done, or failed.' }
    ],
    tabs: [
        { name: 'Tabs.Root', description: 'Manages active tab state.' },
        { name: 'Tabs.List', description: 'Groups tab triggers.' },
        { name: 'Tabs.Trigger', description: 'Selects a tab panel.' },
        { name: 'Tabs.Content', description: 'Renders a tab panel.' }
    ],
    'tag-input': [
        { name: 'TagInput.Root', description: 'Owns tags and draft entry state.' },
        { name: 'TagInput.List', description: 'Groups the entered tags.' },
        { name: 'TagInput.Tag', description: 'Renders one tag with its remove control.' },
        { name: 'TagInput.Input', description: 'Accepts new tag text.' }
    ],
    textarea: [{ name: 'Textarea', description: 'Accepts a multi-line value.' }],
    toast: [
        { name: 'Toast', description: 'Renders a single notification.' },
        {
            name: 'Toaster',
            description: 'Hosts the toast stack. Mount it once; toast() needs it.'
        }
    ],
    toggle: [{ name: 'Toggle', description: 'Toggles a pressed state.' }],
    'toggle-group': [
        { name: 'ToggleGroup.Root', description: 'Manages toggle group selection.' },
        { name: 'ToggleGroup.Item', description: 'Defines a toggle group option.' }
    ],
    tool: [
        { name: 'Tool.Root', description: 'Times the run and tracks which call is selected.' },
        { name: 'Tool.Strip', description: 'Lays the calls out on one line that wraps.' },
        {
            name: 'Tool.Call',
            description: 'Shows one step as an icon, and as a label while it runs or is selected.'
        },
        { name: 'Tool.Actions', description: 'Holds the buttons for a call that needs approval.' },
        { name: 'Tool.Time', description: 'Shows how long the run has taken.' },
        { name: 'Tool.Detail', description: 'Opens under the strip when its call is selected.' },
        { name: 'Tool.Input', description: 'Shows the arguments a call was made with.' },
        { name: 'Tool.Output', description: 'Shows what a call returned.' }
    ],
    tooltip: [
        { name: 'Tooltip.Root', description: 'Sets placement and open and close delays.' },
        { name: 'Tooltip.Trigger', description: 'Opens the tooltip on hover or focus.' },
        { name: 'Tooltip.Content', description: 'Supplies the tooltip text.' }
    ],
    typography: [
        {
            name: 'Typography.Title',
            description: 'Renders a component heading at the h1 to h6 level you pass.'
        },
        { name: 'Typography.H1', description: 'Renders the primary document heading.' },
        { name: 'Typography.H2', description: 'Renders a document section heading.' },
        { name: 'Typography.H3', description: 'Renders a document subsection heading.' },
        { name: 'Typography.H4', description: 'Renders a fourth-level document heading.' },
        { name: 'Typography.H5', description: 'Renders a subdued fifth-level heading.' },
        { name: 'Typography.H6', description: 'Renders a subdued sixth-level heading.' },
        { name: 'Typography.Text', description: 'Renders lead, body, or supporting prose.' },
        { name: 'Typography.InlineCode', description: 'Renders code within prose.' },
        { name: 'Typography.Description', description: 'Renders muted text under a Title.' },
        { name: 'Typography.Metadata', description: 'Renders small muted text in a span.' }
    ]
} satisfies Record<ComponentSlug, ComponentPart[]>;
