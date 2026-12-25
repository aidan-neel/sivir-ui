/**
 * Public entry for `@sivir-ui/svelte`.
 *
 * Single-element components are re-exported by name:
 *   import { Button } from '@sivir-ui/svelte';
 *
 * Compound components are re-exported as a namespace so their parts stay
 * grouped:
 *   import { AlertDialog } from '@sivir-ui/svelte';
 *   <AlertDialog.Root> … </AlertDialog.Root>
 *
 * Every component is also reachable directly at
 * `@sivir-ui/svelte/components/<name>` for finer-grained imports.
 */

// ─── Single-element components ───────────────────────────────────────
export { default as BrandMark } from './brand-mark.svelte';

export type BrandMarkProps = {
    size?: number;
    class?: string;
    label?: string;
};

export type {
    AccordionContentProps,
    AccordionItemProps,
    AccordionProps,
    AccordionTriggerProps
} from './components/accordion';
// ─── Compound components (namespaced) ────────────────────────────────
export * as Accordion from './components/accordion';
export type {
    AlertDescriptionProps,
    AlertProps,
    AlertTitleProps,
    AlertVariant
} from './components/alert';
export * as Alert from './components/alert';
export type {
    AlertDialogActionProps,
    AlertDialogContentProps,
    AlertDialogProps
} from './components/alert-dialog';
export * as AlertDialog from './components/alert-dialog';
export type {
    AttachmentDropProps,
    AttachmentItemProps,
    AttachmentListProps,
    AttachmentNameProps,
    AttachmentPreviewProps,
    AttachmentProps,
    AttachmentRejection,
    AttachmentRejectionCode,
    AttachmentRemoveProps,
    AttachmentRetryProps,
    AttachmentStatus,
    AttachmentStatusProps,
    AttachmentTriggerProps,
    AttachmentVariant
} from './components/attachment';
export * as Attachment from './components/attachment';
export type { AvatarFallbackProps, AvatarImageProps, AvatarProps } from './components/avatar';
export * as Avatar from './components/avatar';
export type { BadgeProps, BadgeVariant } from './components/badge';
export { Badge } from './components/badge';
export type {
    BreadcrumbItemProps,
    BreadcrumbProps,
    BreadcrumbSeparatorProps
} from './components/breadcrumb';
export * as Breadcrumb from './components/breadcrumb';
export type { ButtonProps, ButtonStatus, ButtonVariant } from './components/button';
export { Button } from './components/button';
export type {
    CardContentProps,
    CardDescriptionProps,
    CardFooterProps,
    CardHeaderProps,
    CardProps,
    CardTitleProps
} from './components/card';
export * as Card from './components/card';
export type {
    ChartAreaProps,
    ChartBarProps,
    ChartCanvasProps,
    ChartCrosshairProps,
    ChartCurve,
    ChartDomain,
    ChartEmptyProps,
    ChartFormat,
    ChartGridProps,
    ChartHeaderProps,
    ChartKeyProps,
    ChartLegendItemProps,
    ChartLegendProps,
    ChartLineProps,
    ChartMarkerProps,
    ChartPieProps,
    ChartReadout,
    ChartReadoutItem,
    ChartReferenceLineProps,
    ChartRootProps,
    ChartSeries,
    ChartSeriesType,
    ChartTableProps,
    ChartTitleProps,
    ChartTooltipItemProps,
    ChartTooltipLabelProps,
    ChartTooltipProps,
    ChartValueProps,
    ChartX,
    ChartXAxisProps,
    ChartYAxisProps
} from './components/chart';
export * as Chart from './components/chart';
export type { CheckboxProps } from './components/checkbox';
export { Checkbox } from './components/checkbox';
export type {
    CodeBlockActionsProps,
    CodeBlockContentProps,
    CodeBlockCopyPlacement,
    CodeBlockCopyProps,
    CodeBlockHeaderProps,
    CodeBlockListProps,
    CodeBlockProps,
    CodeBlockTab,
    CodeBlockTheme,
    CodeBlockTriggerProps
} from './components/code-block';
export { CodeBlock } from './components/code-block';
export type {
    CollapsibleContentProps,
    CollapsibleProps,
    CollapsibleTriggerProps
} from './components/collapsible';
export * as Collapsible from './components/collapsible';
export type {
    ColorFormat,
    ColorOption,
    ColorPickerProps
} from './components/color-picker';
export * as ColorPicker from './components/color-picker';
export type { ComboboxItem, ComboboxRootProps, ComboboxTriggerProps } from './components/combobox';
export * as Combobox from './components/combobox';
export type { CommandItem, CommandItemProps, CommandProps } from './components/command';
export * as Command from './components/command';
export type {
    ComposerActionsProps,
    ComposerCardProps,
    ComposerContextBarProps,
    ComposerContextCompactProps,
    ComposerContextContentProps,
    ComposerContextLegendProps,
    ComposerContextProps,
    ComposerContextSegment,
    ComposerContextStatusProps,
    ComposerContextTotalProps,
    ComposerContextTriggerProps,
    ComposerContextVariant,
    ComposerFooterProps,
    ComposerInputProps,
    ComposerMention,
    ComposerMentionTone,
    ComposerMenuItemProps,
    ComposerMenuProps,
    ComposerProps,
    ComposerShelfHeaderProps,
    ComposerShelfItemProps,
    ComposerShelfProps,
    ComposerStatus,
    ComposerSubmitAction,
    ComposerSubmitProps,
    ComposerSubmitState,
    ComposerToolbarProps,
    ComposerVoiceCancelProps,
    ComposerVoiceFinishProps,
    ComposerVoiceProps,
    ComposerVoiceStatus,
    ComposerVoiceTimeProps,
    ComposerVoiceWaveProps
} from './components/composer';
export * as Composer from './components/composer';
export type {
    ContextMenuCheckboxItemProps,
    ContextMenuContentProps,
    ContextMenuItemProps,
    ContextMenuProps,
    ContextMenuSeparatorProps,
    ContextMenuSubContentProps,
    ContextMenuSubProps,
    ContextMenuSubTriggerProps,
    ContextMenuTriggerProps
} from './components/context-menu';
export * as ContextMenu from './components/context-menu';
export type {
    ConversationContentProps,
    ConversationEmptyProps,
    ConversationPrompt,
    ConversationRailProps,
    ConversationRootProps,
    ConversationScrollButtonProps
} from './components/conversation';
export * as Conversation from './components/conversation';
export type { CopyButtonProps } from './components/copy-button';
export { CopyButton } from './components/copy-button';
export type {
    DropdownMenuCheckboxItemProps,
    DropdownMenuItemProps,
    DropdownMenuProps,
    DropdownMenuRadioGroupProps,
    DropdownMenuRadioItemProps
} from './components/dropdown-menu';
export * as DropdownMenu from './components/dropdown-menu';
export type {
    FileDiffChangeType,
    FileDiffContentProps,
    FileDiffContext,
    FileDiffLine,
    FileDiffLineNumberProps,
    FileDiffRootProps,
    FileDiffRowProps,
    FileDiffTheme,
    FileDiffTopBarProps
} from './components/file-diff';
export * as FileDiff from './components/file-diff';
export type {
    FullscreenNavCloseProps,
    FullscreenNavContentProps,
    FullscreenNavGroupProps,
    FullscreenNavLinkProps,
    FullscreenNavProps,
    FullscreenNavTriggerProps
} from './components/fullscreen-nav';
export * as FullscreenNav from './components/fullscreen-nav';
export type {
    GaugeIndicatorProps,
    GaugeRootProps,
    GaugeSize,
    GaugeTone,
    GaugeTrackProps,
    GaugeValueProps,
    GaugeValueState
} from './components/gauge';
export * as Gauge from './components/gauge';
export type {
    HoverCardContentProps,
    HoverCardProps,
    HoverCardTriggerProps
} from './components/hover-card';
export * as HoverCard from './components/hover-card';
export type { InputProps } from './components/input';
export { Input } from './components/input';
export type { LabelProps } from './components/label';
export { Label } from './components/label';
export type { MarkdownProps } from './components/markdown';
export { Markdown } from './components/markdown';
export type {
    MessageActionsProps,
    MessageContentProps,
    MessageEditorActions,
    MessageEditorProps,
    MessageFrom,
    MessageIconProps,
    MessageRootProps,
    MessageSignatureProps,
    MessageStatus
} from './components/message';
export * as Message from './components/message';
export type {
    ModalBodyProps,
    ModalCloseProps,
    ModalConfirmProps,
    ModalContentProps,
    ModalDescriptionProps,
    ModalFooterProps,
    ModalHeaderProps,
    ModalOrientation,
    ModalProps,
    ModalSize,
    ModalTitleProps,
    ModalTriggerProps
} from './components/modal';
export * as Modal from './components/modal';
export type {
    ModelSelectorContentProps,
    ModelSelectorDetailProps,
    ModelSelectorEffort,
    ModelSelectorEffortProps,
    ModelSelectorEmptyProps,
    ModelSelectorFact,
    ModelSelectorFactsProps,
    ModelSelectorFavoriteProps,
    ModelSelectorGroup,
    ModelSelectorGroupProps,
    ModelSelectorItemProps,
    ModelSelectorListProps,
    ModelSelectorOption,
    ModelSelectorPanelProps,
    ModelSelectorProps,
    ModelSelectorProvidersProps,
    ModelSelectorSearchProps,
    ModelSelectorTitleProps,
    ModelSelectorTriggerProps,
    ModelSelectorValueProps
} from './components/model-selector';
export * as ModelSelector from './components/model-selector';
export type {
    NavigationMenuContentProps,
    NavigationMenuItemProps,
    NavigationMenuLinkDescriptionProps,
    NavigationMenuLinkProps,
    NavigationMenuLinkTitleProps,
    NavigationMenuListProps,
    NavigationMenuProps,
    NavigationMenuTriggerProps,
    NavigationMenuViewportProps
} from './components/navigation-menu';
export * as NavigationMenu from './components/navigation-menu';
export type { PaginationProps } from './components/pagination';
export { Pagination } from './components/pagination';
export type {
    Placement,
    PopoverContentProps,
    PopoverProps,
    PopoverTitleProps,
    PopoverTriggerProps
} from './components/popover';
export * as Popover from './components/popover';
export type { ProgressProps } from './components/progress';
export { Progress } from './components/progress';
export type {
    QuestionActionProps,
    QuestionActionsProps,
    QuestionAnswer,
    QuestionAnswersItem,
    QuestionAnswersProps,
    QuestionContentProps,
    QuestionDescriptionProps,
    QuestionErrorProps,
    QuestionInputProps,
    QuestionOptionProps,
    QuestionOptionsProps,
    QuestionOtherProps,
    QuestionProgressProps,
    QuestionProps,
    QuestionStatus,
    QuestionSubmitProps,
    QuestionTitleProps,
    QuestionType
} from './components/question';
export * as Question from './components/question';
export type { RadioGroupItemProps, RadioGroupProps } from './components/radio-group';
export * as RadioGroup from './components/radio-group';
export type {
    ReasoningContentProps,
    ReasoningOrbProps,
    ReasoningRootProps,
    ReasoningStepProps,
    ReasoningStepStatus,
    ReasoningStepsProps,
    ReasoningTriggerProps,
    ReasoningTriggerState
} from './components/reasoning';
export * as Reasoning from './components/reasoning';
export type { ReorderListProps } from './components/reorder-list';
export { ReorderList } from './components/reorder-list';
export type { ResponseStreamProps } from './components/response-stream';
export { ResponseStream } from './components/response-stream';
export type { ScrollAreaProps } from './components/scroll-area';
export { ScrollArea } from './components/scroll-area';
export type { SelectItemProps, SelectProps, SelectValueProps } from './components/select';
export * as Select from './components/select';
export type {
    SheetCloseProps,
    SheetContentProps,
    SheetDescriptionProps,
    SheetFooterProps,
    SheetHeaderProps,
    SheetProps,
    SheetTitleProps,
    SheetTriggerProps
} from './components/sheet';
export * as Sheet from './components/sheet';
export type { ShortcutProps } from './components/shortcut';
export { Shortcut } from './components/shortcut';
export type { ShowMoreProps } from './components/show-more';
export { ShowMore } from './components/show-more';
export type {
    SidebarContentProps,
    SidebarFooterProps,
    SidebarGroupContentProps,
    SidebarGroupLabelProps,
    SidebarGroupProps,
    SidebarHeaderProps,
    SidebarInsetProps,
    SidebarItemActionProps,
    SidebarItemBadgeProps,
    SidebarItemButtonProps,
    SidebarItemLabelProps,
    SidebarItemProps,
    SidebarMenuProps,
    SidebarPanelProps,
    SidebarProps,
    SidebarTriggerProps
} from './components/sidebar';
export * as Sidebar from './components/sidebar';
export type { SkeletonProps, SkeletonSwapProps } from './components/skeleton';
export { Skeleton, SkeletonSwap } from './components/skeleton';
export type {
    SliderLabelProps,
    SliderProps,
    SliderRangeProps,
    SliderThumbProps,
    SliderValueProps
} from './components/slider';
export { Slider } from './components/slider';
export type {
    SourceClaimProps,
    SourceContentProps,
    SourceDescriptionProps,
    SourceIconProps,
    SourceItemProps,
    SourceLabelProps,
    SourcePagerProps,
    SourceQuoteProps,
    SourceRootProps,
    SourceTitleProps
} from './components/source';
export * as Source from './components/source';
export type { SpinnerProps } from './components/spinner';
export { Spinner } from './components/spinner';
export type { SwitchProps } from './components/switch';
export { Switch } from './components/switch';
export type {
    TabsContentProps,
    TabsListProps,
    TabsProps,
    TabsTriggerProps,
    TabsVariant
} from './components/tabs';
export * as Tabs from './components/tabs';
export type {
    TagInputInputProps,
    TagInputListProps,
    TagInputProps,
    TagInputRejection,
    TagInputRejectionCode,
    TagInputTagProps,
    TagInputVariant
} from './components/tag-input';
export * as TagInput from './components/tag-input';
export type { TaskStep, TaskStepStatus, TaskStepsProps } from './components/task-steps';
export { TaskSteps } from './components/task-steps';
export type { TextareaProps } from './components/textarea';
export { Textarea } from './components/textarea';
export type {
    ToastAction,
    ToastFn,
    ToastState,
    ToastType,
    ToastUIState
} from './components/toast';
// Toast ships a component plus its imperative helpers.
export { getToastUIState, Toast, Toaster, toast } from './components/toast';
export type { ToggleProps } from './components/toggle';
export { Toggle } from './components/toggle';
export type { ToggleGroupItemProps, ToggleGroupProps } from './components/toggle-group';
export * as ToggleGroup from './components/toggle-group';
export type {
    ToolActionsProps,
    ToolCallProps,
    ToolDetailProps,
    ToolInputProps,
    ToolOutputProps,
    ToolRootProps,
    ToolState,
    ToolStripProps,
    ToolTimeProps
} from './components/tool';
export * as Tool from './components/tool';
export type {
    TooltipContentProps,
    TooltipPlacement,
    TooltipProps,
    TooltipTriggerProps
} from './components/tooltip';
export * as Tooltip from './components/tooltip';
export type {
    HeadingLevel,
    HeadingTag,
    TypographyDescriptionProps,
    TypographyHeadingProps,
    TypographyInlineCodeProps,
    TypographyMetadataProps,
    TypographyTextProps,
    TypographyTextVariant,
    TypographyTitleProps
} from './components/typography';
export * as Typography from './components/typography';
