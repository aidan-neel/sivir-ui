<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { QuestionActionsProps } from '.';
    import { getQuestionContext } from './context.svelte';
    import ErrorNotice from './question-error.svelte';

    let { class: className, children, ...rest }: QuestionActionsProps = $props();

    const context = getQuestionContext();
    const placed = context.errorPlaced;
</script>

{#if !placed}
    <ErrorNotice />
{/if}
<div
    {...rest}
    data-ui="question-actions"
    data-state={context.status}
    class={cn(className, 'flex flex-wrap items-center justify-end gap-1 px-2 pb-2')}
>
    {@render children?.()}
</div>
