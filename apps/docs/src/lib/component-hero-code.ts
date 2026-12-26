import {
    accordionCode,
    accordionDefaults
} from '../routes/docs/components/accordion/playground/playground';
import {
    alertDialogCode,
    alertDialogDefaults
} from '../routes/docs/components/alert-dialog/playground/playground';
import {
    attachmentCode,
    attachmentDefaults
} from '../routes/docs/components/attachment/playground/playground';
import { avatarCode, avatarDefaults } from '../routes/docs/components/avatar/playground/playground';
import { badgeCode, badgeDefaults } from '../routes/docs/components/badge/playground/playground';
import { playgroundCode } from '../routes/docs/components/button/playground/playground';
import { cardCode, cardDefaults } from '../routes/docs/components/card/playground/playground';
import { chartCode, chartDefaults } from '../routes/docs/components/chart/playground/playground';
import {
    checkboxCode,
    checkboxDefaults
} from '../routes/docs/components/checkbox/playground/playground';
import {
    codeBlockCode,
    codeBlockDefaults
} from '../routes/docs/components/code-block/playground/playground';
import {
    collapsibleCode,
    collapsibleDefaults
} from '../routes/docs/components/collapsible/playground/playground';
import {
    colorPickerCode,
    colorPickerDefaults
} from '../routes/docs/components/color-picker/playground/playground';
import {
    comboboxCode,
    comboboxDefaults
} from '../routes/docs/components/combobox/playground/playground';
import {
    composerCode,
    composerDefaults
} from '../routes/docs/components/composer/playground/playground';
import {
    copyButtonCode,
    copyButtonDefaults
} from '../routes/docs/components/copy-button/playground/playground';
import {
    dropdownMenuCode,
    dropdownMenuDefaults
} from '../routes/docs/components/dropdown-menu/playground/playground';
import {
    fileDiffCode,
    fileDiffDefaults
} from '../routes/docs/components/file-diff/playground/playground';
import { gaugeCode, gaugeDefaults } from '../routes/docs/components/gauge/playground/playground';
import {
    hoverCardCode,
    hoverCardDefaults
} from '../routes/docs/components/hover-card/playground/playground';
import { inputCode, inputDefaults } from '../routes/docs/components/input/playground/playground';
import {
    messageCode,
    messageDefaults
} from '../routes/docs/components/message/playground/playground';
import { modalCode, modalDefaults } from '../routes/docs/components/modal/playground/playground';
import {
    modelSelectorCode,
    modelSelectorDefaults
} from '../routes/docs/components/model-selector/playground/playground';
import {
    navigationMenuCode,
    navigationMenuDefaults
} from '../routes/docs/components/navigation-menu/playground/playground';
import {
    PAGINATION_START_PAGE,
    paginationCode,
    paginationDefaults
} from '../routes/docs/components/pagination/playground/playground';
import {
    popoverCode,
    popoverDefaults
} from '../routes/docs/components/popover/playground/playground';
import {
    progressCode,
    progressDefaults
} from '../routes/docs/components/progress/playground/playground';
import {
    questionCode,
    questionDefaults
} from '../routes/docs/components/question/playground/playground';
import {
    radioGroupCode,
    radioGroupDefaults
} from '../routes/docs/components/radio-group/playground/playground';
import {
    reasoningCode,
    reasoningDefaults
} from '../routes/docs/components/reasoning/playground/playground';
import {
    responseStreamCode,
    responseStreamDefaults
} from '../routes/docs/components/response-stream/playground/playground';
import {
    scrollAreaCode,
    scrollAreaDefaults
} from '../routes/docs/components/scroll-area/playground/playground';
import { selectCode, selectDefaults } from '../routes/docs/components/select/playground/playground';
import { sheetCode, sheetDefaults } from '../routes/docs/components/sheet/playground/playground';
import {
    showMoreCode,
    showMoreDefaults
} from '../routes/docs/components/show-more/playground/playground';
import {
    sidebarCode,
    sidebarDefaults
} from '../routes/docs/components/sidebar/playground/playground';
import {
    skeletonCode,
    skeletonDefaults
} from '../routes/docs/components/skeleton/playground/playground';
import { sliderCode, sliderDefaults } from '../routes/docs/components/slider/playground/playground';
import {
    spinnerCode,
    spinnerDefaults
} from '../routes/docs/components/spinner/playground/playground';
import { switchCode, switchDefaults } from '../routes/docs/components/switch/playground/playground';
import { tabsCode, tabsDefaults } from '../routes/docs/components/tabs/playground/playground';
import {
    tagInputCode,
    tagInputDefaults
} from '../routes/docs/components/tag-input/playground/playground';
import {
    taskStepsCode,
    taskStepsDefaults
} from '../routes/docs/components/task-steps/playground/playground';
import {
    textareaCode,
    textareaDefaults
} from '../routes/docs/components/textarea/playground/playground';
import { toastCode, toastDefaults } from '../routes/docs/components/toast/playground/playground';
import { toggleCode, toggleDefaults } from '../routes/docs/components/toggle/playground/playground';
import {
    toggleGroupCode,
    toggleGroupDefaults
} from '../routes/docs/components/toggle-group/playground/playground';
import { toolCode, toolDefaults } from '../routes/docs/components/tool/playground/playground';
import {
    tooltipCode,
    tooltipDefaults
} from '../routes/docs/components/tooltip/playground/playground';
import type { ComponentSlug } from './component-anatomy';
import { exampleSource } from './component-sources';

export const playgroundHeroCode: Partial<Record<ComponentSlug, () => string>> = {
    accordion: () => accordionCode(accordionDefaults),
    'alert-dialog': () => alertDialogCode(alertDialogDefaults),
    attachment: () => attachmentCode(attachmentDefaults),
    avatar: () => avatarCode(avatarDefaults),
    badge: () => badgeCode(badgeDefaults),
    button: () => playgroundCode({ example: 'default', variant: 'primary', size: 'md' }),
    card: () => cardCode(cardDefaults),
    chart: () => chartCode(chartDefaults),
    checkbox: () => checkboxCode(checkboxDefaults),
    'code-block': () => codeBlockCode(codeBlockDefaults),
    collapsible: () => collapsibleCode(collapsibleDefaults),
    'color-picker': () => colorPickerCode(colorPickerDefaults),
    combobox: () => comboboxCode(comboboxDefaults),
    composer: () => composerCode(composerDefaults),
    'copy-button': () => copyButtonCode(copyButtonDefaults),
    'dropdown-menu': () => dropdownMenuCode(dropdownMenuDefaults),
    'file-diff': () => fileDiffCode(fileDiffDefaults),
    gauge: () => gaugeCode(gaugeDefaults),
    'hover-card': () => hoverCardCode(hoverCardDefaults),
    input: () => inputCode(inputDefaults),
    message: () => messageCode(messageDefaults),
    modal: () => modalCode(modalDefaults),
    'model-selector': () => modelSelectorCode(modelSelectorDefaults),
    'navigation-menu': () => navigationMenuCode(navigationMenuDefaults),
    pagination: () => paginationCode(paginationDefaults, PAGINATION_START_PAGE),
    popover: () => popoverCode(popoverDefaults),
    progress: () => progressCode(progressDefaults),
    question: () => questionCode(questionDefaults),
    'radio-group': () => radioGroupCode(radioGroupDefaults),
    reasoning: () => reasoningCode(reasoningDefaults),
    'response-stream': () => responseStreamCode(responseStreamDefaults),
    'scroll-area': () => scrollAreaCode(scrollAreaDefaults),
    select: () => selectCode(selectDefaults),
    sheet: () => sheetCode(exampleSource('sheet', 'hero'), sheetDefaults),
    'show-more': () => showMoreCode(showMoreDefaults),
    sidebar: () => sidebarCode(exampleSource('sidebar', 'hero'), sidebarDefaults),
    skeleton: () => skeletonCode(skeletonDefaults),
    slider: () => sliderCode(sliderDefaults),
    spinner: () => spinnerCode(spinnerDefaults),
    switch: () => switchCode(switchDefaults),
    tabs: () => tabsCode(tabsDefaults),
    'tag-input': () => tagInputCode({ ...tagInputDefaults, example: 'topics' }),
    'task-steps': () => taskStepsCode(taskStepsDefaults),
    textarea: () => textareaCode(textareaDefaults),
    toast: () => toastCode(toastDefaults),
    toggle: () => toggleCode(toggleDefaults),
    'toggle-group': () => toggleGroupCode(toggleGroupDefaults),
    tool: () => toolCode(toolDefaults),
    tooltip: () => tooltipCode(tooltipDefaults)
};
