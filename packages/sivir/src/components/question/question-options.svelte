<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { QuestionOptionsProps } from '.';
    import { getQuestionContext } from './context.svelte';

    let { class: className, children, ...rest }: QuestionOptionsProps = $props();
    const context = getQuestionContext();
</script>

<div
    {...rest}
    data-ui="question-options"
    data-type={context.type}
    class={cn(className, '@container grid gap-px px-2 pt-2.5 pb-2 [counter-reset:question-option]')}
>
    {@render children?.()}
</div>
